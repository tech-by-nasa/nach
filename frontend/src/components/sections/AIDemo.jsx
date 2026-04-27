import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./PainToPower";
import MagneticButton from "@/components/widgets/MagneticButton";
import { Phone, MessageSquare, CalendarCheck } from "lucide-react";

const TRANSCRIPT = [
    { who: "customer", text: "Hi, do you have pricing for a website?" },
    {
        who: "ai",
        text: "Absolutely. Quick question — is this for a service business, ecommerce, or a startup launch?",
    },
    { who: "customer", text: "It's for my dental clinic." },
    {
        who: "ai",
        text: "Perfect. We have a Growth plan made for clinics — site + AI receptionist + bookings. Want me to send a 5-minute call invite?",
    },
];

export default function AIDemo() {
    return (
        <section
            id="ai-demo"
            className="relative py-28 md:py-36 px-6 md:px-10 overflow-hidden"
            data-testid="ai-demo-section"
        >
            <div className="absolute -left-40 top-1/3 w-[500px] h-[500px] rounded-full bg-[#00D18F]/10 blur-[120px]" />

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <SectionHeader
                        overline="Live Demo"
                        title="Talk To AI Now"
                        sub="This AI works while you sleep. Books leads, qualifies prospects, never takes a day off."
                    />

                    <div className="mt-10 flex flex-wrap gap-3">
                        <MagneticButton
                            testid="ai-demo-call-btn"
                            onClick={() =>
                                document
                                    .getElementById("contact")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                        >
                            <Phone size={16} /> Call Demo
                        </MagneticButton>
                        <MagneticButton
                            testid="ai-demo-chat-btn"
                            variant="ghost"
                            onClick={() => {
                                const orb = document.querySelector(
                                    '[data-testid="floating-ai-orb"]'
                                );
                                orb?.click();
                            }}
                        >
                            <MessageSquare size={16} /> Chat Demo
                        </MagneticButton>
                        <MagneticButton
                            testid="ai-demo-book-btn"
                            variant="outline"
                            onClick={() =>
                                document
                                    .getElementById("contact")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                        >
                            <CalendarCheck size={16} /> Book Setup
                        </MagneticButton>
                    </div>

                    <p className="mt-10 font-display text-2xl md:text-3xl text-white/90 italic tracking-tight">
                        "This AI works while you sleep."
                    </p>
                </div>

                <div className="relative h-[560px]" data-testid="ai-demo-mockup">
                    {/* Phone mockup */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="absolute left-1/2 -translate-x-1/2 top-0 w-[300px] h-[560px] glass-strong rounded-[40px] p-3 border border-white/10 animate-float"
                        style={{ boxShadow: "0 30px 80px rgba(0,209,143,0.15)" }}
                    >
                        <div className="relative w-full h-full bg-[#0B0B0D] rounded-[32px] border border-white/5 p-5 overflow-hidden">
                            <div className="flex items-center justify-between text-[10px] text-white/40 font-mono">
                                <span>9:41</span>
                                <span>NACH AI</span>
                            </div>

                            <div className="mt-4 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00D18F] to-[#00BFFF] grid place-items-center animate-pulse-glow">
                                    <Phone size={16} className="text-[#0B0B0D]" />
                                </div>
                                <div>
                                    <div className="text-white text-sm font-semibold">
                                        NACH AI
                                    </div>
                                    <div className="text-[10px] text-[#00D18F] flex items-center gap-1">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#00D18F] animate-pulse" />
                                        Live · 00:42
                                    </div>
                                </div>
                            </div>

                            {/* Voice waveform */}
                            <div className="mt-5 flex items-center justify-center gap-1 h-12">
                                {Array.from({ length: 32 }).map((_, i) => (
                                    <span
                                        key={i}
                                        className="wave-bar w-[3px] bg-gradient-to-b from-[#00D18F] to-[#00BFFF] rounded-full"
                                        style={{
                                            height: `${20 + Math.random() * 26}px`,
                                            animationDelay: `${i * 0.06}s`,
                                            animationDuration: `${0.7 + Math.random() * 0.5}s`,
                                        }}
                                    />
                                ))}
                            </div>

                            {/* Transcript */}
                            <div className="mt-5 space-y-2.5 overflow-hidden">
                                {TRANSCRIPT.map((m, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 8 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: 0.5 + i * 0.4 }}
                                        className={`text-[11px] leading-snug px-3 py-2 rounded-2xl max-w-[85%] ${
                                            m.who === "ai"
                                                ? "bg-[#00D18F]/12 border border-[#00D18F]/25 text-white ml-auto"
                                                : "bg-white/5 border border-white/10 text-white/80"
                                        }`}
                                    >
                                        {m.text}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Floating glow orbs */}
                    <div className="absolute top-10 left-4 w-24 h-24 rounded-full bg-[#00D18F]/30 blur-2xl animate-float" />
                    <div
                        className="absolute bottom-20 right-4 w-32 h-32 rounded-full bg-[#00BFFF]/30 blur-2xl animate-float"
                        style={{ animationDelay: "1.5s" }}
                    />
                </div>
            </div>
        </section>
    );
}
