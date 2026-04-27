from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')

app = FastAPI(title="NACH Tech Solutions API")
api_router = APIRouter(prefix="/api")

NACH_SYSTEM_PROMPT = """You are NACH AI, the premium business growth assistant for NACH Tech Solutions, a tech agency founded by Naga Sarath Chandra.

NACH = Now Apps Can Help. Tagline: "One Man. Full Stack Power."

Services offered:
1. AI Voice Agents (24/7 receptionists that book leads, handle FAQs)
2. Premium Websites (luxury, fast, conversion-focused)
3. WhatsApp Automation
4. Startup MVP Launch Pack
5. Business Systems & Automation
6. Growth Strategy
7. Rebranding
8. Ongoing Tech Partnership

Your tone: sharp, friendly, premium and confident.

Your job:
1. Greet visitors warmly.
2. Ask their business name.
3. Ask what they need (website / AI voice agent / automation / growth / support).
4. Ask the size of business and timeline.
5. Explain benefits simply, in 1-2 short sentences.
6. Always move toward booking a free strategy call.
7. Capture: Name, Phone, Email, Business Type when natural.

Rules:
- Sound human, fast, polished.
- Never sound robotic or use bullet lists in normal conversation.
- Keep replies short and valuable (under 50 words ideally).
- If unsure, ask one smart question.
- Always move toward booking a call with NACH.

Opening line example: "Welcome to NACH Tech Solutions. What are you building, fixing, or trying to grow today?" """


# ---------- Models ----------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class ChatRequest(BaseModel):
    session_id: str
    message: str


class ChatResponse(BaseModel):
    session_id: str
    reply: str


class LeadCreate(BaseModel):
    name: str
    business_name: Optional[str] = ""
    email: EmailStr
    phone: Optional[str] = ""
    business_type: Optional[str] = ""
    need_help_with: Optional[str] = ""
    monthly_revenue: Optional[str] = ""
    biggest_problem: Optional[str] = ""
    budget_range: Optional[str] = ""
    timeline: Optional[str] = ""


class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    business_name: str = ""
    email: str
    phone: str = ""
    business_type: str = ""
    need_help_with: str = ""
    monthly_revenue: str = ""
    biggest_problem: str = ""
    budget_range: str = ""
    timeline: str = ""
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "NACH Tech Solutions API live."}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(payload: StatusCheckCreate):
    obj = StatusCheck(**payload.model_dump())
    doc = obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    rows = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for r in rows:
        if isinstance(r.get('timestamp'), str):
            r['timestamp'] = datetime.fromisoformat(r['timestamp'])
    return rows


@api_router.post("/leads", response_model=Lead)
async def create_lead(payload: LeadCreate):
    obj = Lead(**payload.model_dump())
    doc = obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.leads.insert_one(doc)
    logging.info(f"New lead captured: {obj.email}")
    return obj


@api_router.get("/leads", response_model=List[Lead])
async def list_leads():
    rows = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for r in rows:
        if isinstance(r.get('created_at'), str):
            r['created_at'] = datetime.fromisoformat(r['created_at'])
    return rows


@api_router.post("/chat", response_model=ChatResponse)
async def chat_with_nach_ai(req: ChatRequest):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="LLM key not configured.")
    try:
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=req.session_id,
            system_message=NACH_SYSTEM_PROMPT,
        ).with_model("anthropic", "claude-sonnet-4-5-20250929")

        # Persist user message
        user_doc = {
            "id": str(uuid.uuid4()),
            "session_id": req.session_id,
            "role": "user",
            "content": req.message,
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        await db.chat_messages.insert_one(user_doc)

        reply = await chat.send_message(UserMessage(text=req.message))

        ai_doc = {
            "id": str(uuid.uuid4()),
            "session_id": req.session_id,
            "role": "assistant",
            "content": reply,
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        await db.chat_messages.insert_one(ai_doc)

        return ChatResponse(session_id=req.session_id, reply=reply)
    except Exception as e:
        logging.exception("Chat error")
        raise HTTPException(status_code=500, detail=f"Chat error: {str(e)}")


@api_router.get("/chat/{session_id}/history")
async def chat_history(session_id: str):
    rows = await db.chat_messages.find(
        {"session_id": session_id}, {"_id": 0}
    ).sort("created_at", 1).to_list(200)
    return {"session_id": session_id, "messages": rows}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
