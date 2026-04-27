import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Send, X, Mic, Sparkles } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const ROTATING_PROMPTS = [
    "Need more leads?",
    "Want a premium website?",
    "Need AI to answer calls?",
    "Want to automate your business?",
];

const newSessionId = () =>
    `nach-${Math.random().toString(36).slice(2, 10)}-${Date.now()}`;

export default function FloatingOrb() {
    const [open, setOpen] = useState(false);
    const [promptIdx, setPromptIdx] = useState(0);
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content:
                "Welcome to NACH Tech Solutions. What are you building, fixing, or trying to grow today?",
        },
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const sessionRef = useRef(newSessionId());
    const scrollRef = useRef(null);

    useEffect(() => {
        const t = setInterval(
            () => setPromptIdx((i) => (i + 1) % ROTATING_PROMPTS.length),
            3000
        );
        return () => clearInterval(t);
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, loading]);

    const send = async (text) => {
        const msg = (text ?? input).trim();
        if (!msg || loading) return;
        setMessages((m) => [...m, { role: "user", content: msg }]);
        setInput("");
        setLoading(true);
        try {
            const res = await axios.post(`${API}/chat`, {
                session_id: sessionRef.current,
                message: msg,
            });
            setMessages((m) => [...m, { role: "assistant", content: res.data.reply }]);
        } catch (e) {
            setMessages((m) => [
                ...m,
                {
                    role: "assistant",
                    content:
                        "I hit a snag connecting just now. Try once more, or drop your details in the lead form below.",
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Orb button */}
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
                className="fixed bottom-6 right-6 z-[55] flex items-end gap-3"
            >
                {!open && (
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={promptIdx}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            transition={{ duration: 0.4 }}
                            className="hidden md:block glass-strong rounded-full px-4 py-2 text-xs text-white/85 mb-3"
                        >
                            {ROTATING_PROMPTS[promptIdx]}
                        </motion.div>
                    </AnimatePresence>
                )}

                <button
                    onClick={() => setOpen((s) => !s)}
                    data-testid="floating-ai-orb"
                    aria-label="Open NACH AI"
                    className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#00D18F] to-[#00BFFF] grid place-items-center cursor-pointer shadow-[0_0_40px_rgba(0,209,143,0.5)] hover:scale-110 transition-transform animate-pulse-glow"
                >
                    {open ? (
                        <X size={22} className="text-[#0B0B0D]" />
                    ) : (
                        <Sparkles size={22} className="text-[#0B0B0D]" />
                    )}
                    {/* Voice waveform ring (always gently moving) */}
                    {!open && (
                        <div className="absolute -inset-2 rounded-full border border-[#00D18F]/30 animate-pulse-glow pointer-events-none" />
                    )}
                </button>
            </motion.div>

            {/* Chat popup */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="fixed bottom-28 right-6 z-[55] w-[calc(100vw-3rem)] sm:w-[400px] h-[560px] glass-strong rounded-3xl overflow-hidden flex flex-col shadow-2xl"
                        style={{ boxShadow: "0 30px 80px rgba(0,209,143,0.2)" }}
                        data-testid="chat-popup"
                    >
                        {/* Header */}
                        <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3">
                            <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-[#00D18F] to-[#00BFFF] grid place-items-center">
                                <Sparkles size={14} className="text-[#0B0B0D]" />
                                <span className="absolute -bottom-0 -right-0 w-3 h-3 rounded-full bg-[#00D18F] border-2 border-[#0B0B0D] animate-pulse" />
                            </div>
                            <div className="flex-1">
                                <div className="text-sm font-semibold text-white">NACH AI</div>
                                <div className="text-[10px] text-[#00D18F]">
                                    Online · Premium Growth Assistant
                                </div>
                            </div>
                            {/* Mini waveform */}
                            <div className="flex items-end gap-0.5 h-5">
                                {[0, 1, 2, 3].map((i) => (
                                    <span
                                        key={i}
                                        className="wave-bar w-[2px] bg-[#00D18F] rounded-full"
                                        style={{
                                            height: "100%",
                                            animationDelay: `${i * 0.15}s`,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Messages */}
                        <div
                            ref={scrollRef}
                            className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
                            data-testid="chat-messages"
                        >
                            {messages.map((m, i) => (
                                <div
                                    key={i}
                                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    <div
                                        className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                                            m.role === "user"
                                                ? "bg-[#00D18F] text-[#0B0B0D] rounded-br-md"
                                                : "bg-white/8 border border-white/10 text-white rounded-bl-md"
                                        }`}
                                    >
                                        {m.content}
                                    </div>
                                </div>
                            ))}
                            {loading && (
                                <div className="flex justify-start">
                                    <div className="bg-white/8 border border-white/10 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#00D18F] animate-bounce" />
                                        <span
                                            className="w-1.5 h-1.5 rounded-full bg-[#00D18F] animate-bounce"
                                            style={{ animationDelay: "0.15s" }}
                                        />
                                        <span
                                            className="w-1.5 h-1.5 rounded-full bg-[#00D18F] animate-bounce"
                                            style={{ animationDelay: "0.3s" }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Quick actions */}
                        <div className="px-4 pb-3 flex flex-wrap gap-2">
                            {[
                                {
                                    label: "Talk Now",
                                    msg: "I want to talk to you about my business.",
                                },
                                {
                                    label: "Get Quote",
                                    msg: "Can you send me a custom quote?",
                                },
                                {
                                    label: "See Demo",
                                    msg: "Show me a live demo of the AI agent.",
                                },
                            ].map((q) => (
                                <button
                                    key={q.label}
                                    onClick={() => send(q.msg)}
                                    data-testid={`chat-quick-${q.label.toLowerCase().replace(" ", "-")}`}
                                    className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 hover:border-[#00D18F]/50 hover:text-[#00D18F] transition-colors"
                                >
                                    {q.label}
                                </button>
                            ))}
                        </div>

                        {/* Input */}
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                send();
                            }}
                            className="px-4 pb-4 pt-2 border-t border-white/5 flex gap-2"
                        >
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask NACH AI..."
                                data-testid="chat-input"
                                className="flex-1 px-4 py-3 rounded-full bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#00D18F]/50"
                            />
                            <button
                                type="submit"
                                data-testid="chat-send-btn"
                                disabled={loading || !input.trim()}
                                className="w-11 h-11 rounded-full bg-gradient-to-br from-[#00D18F] to-[#00BFFF] grid place-items-center text-[#0B0B0D] disabled:opacity-50 hover:scale-105 transition-transform"
                                aria-label="Send"
                            >
                                <Send size={16} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
