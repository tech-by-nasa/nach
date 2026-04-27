import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://luxury-automation-3.preview.emergentagent.com').rstrip('/')
# fallback to frontend .env value if REACT_APP_BACKEND_URL is not in env


@pytest.fixture(scope="module")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
def test_root_health(api):
    r = api.get(f"{BASE_URL}/api/", timeout=30)
    assert r.status_code == 200
    data = r.json()
    assert "message" in data
    assert "NACH" in data["message"]


# ---------- Leads ----------
def test_create_lead_and_verify_list(api):
    payload = {
        "name": "TEST_User",
        "email": f"test_{uuid.uuid4().hex[:8]}@example.com",
        "need_help_with": "AI Voice Agent",
        "business_name": "TEST_Biz"
    }
    r = api.post(f"{BASE_URL}/api/leads", json=payload, timeout=30)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["name"] == payload["name"]
    assert data["email"] == payload["email"]
    assert data["need_help_with"] == payload["need_help_with"]
    assert "id" in data and len(data["id"]) > 0
    assert "created_at" in data
    # ISO format check
    assert "T" in data["created_at"]

    # GET list to verify persistence
    r2 = api.get(f"{BASE_URL}/api/leads", timeout=30)
    assert r2.status_code == 200
    leads = r2.json()
    assert isinstance(leads, list)
    # Ensure no _id leaked
    for lead in leads:
        assert "_id" not in lead
    emails = [x["email"] for x in leads]
    assert payload["email"] in emails


def test_create_lead_invalid_email(api):
    payload = {"name": "TEST_invalid", "email": "not-an-email", "need_help_with": "test"}
    r = api.post(f"{BASE_URL}/api/leads", json=payload, timeout=30)
    assert r.status_code == 422


# ---------- Chat ----------
def test_chat_endpoint_basic(api):
    session_id = f"test-session-{uuid.uuid4().hex[:8]}"
    r = api.post(
        f"{BASE_URL}/api/chat",
        json={"session_id": session_id, "message": "Hi, I need a premium website."},
        timeout=90,
    )
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["session_id"] == session_id
    assert "reply" in data
    assert isinstance(data["reply"], str)
    assert len(data["reply"].strip()) > 0


def test_chat_history(api):
    session_id = f"test-session-hist-{uuid.uuid4().hex[:8]}"
    r = api.post(
        f"{BASE_URL}/api/chat",
        json={"session_id": session_id, "message": "Tell me about AI voice agents."},
        timeout=90,
    )
    assert r.status_code == 200

    h = api.get(f"{BASE_URL}/api/chat/{session_id}/history", timeout=30)
    assert h.status_code == 200
    data = h.json()
    assert data["session_id"] == session_id
    assert isinstance(data["messages"], list)
    assert len(data["messages"]) >= 2
    roles = [m["role"] for m in data["messages"]]
    assert "user" in roles
    assert "assistant" in roles
    for m in data["messages"]:
        assert "_id" not in m
