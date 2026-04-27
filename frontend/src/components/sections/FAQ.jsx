import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "./PainToPower";
import { Plus } from "lucide-react";

const FAQS = [
    {
        q: "How is this different from hiring a freelancer or an agency?",
        a: "You work directly with me — the builder, strategist and operator. No account managers, no handoffs, no lost context. That's why most projects ship in days instead of months.",
    },
    {
        q: "How fast can I get a website or AI voice agent live?",
        a: "Starter landing pages: 3-5 days. Full premium website: 7-14 days. AI voice agents: 7 days end-to-end (including call routing, knowledge base and live testing).",
    },
    {
        q: "What if I don't know what I need yet?",
        a: "That's exactly what the free 30-minute discovery call is for. I'll audit your current setup, identify the biggest gaps, and send you a concrete plan — even if you don't end up hiring me.",
    },
    {
        q: "Can the AI voice agent sound human and handle my industry's questions?",
        a: "Yes. Every voice agent is trained on your specific FAQs, pricing, policies and booking flow. Callers rarely realize they're speaking to AI — and when they do, they appreciate the 24/7 availability.",
    },
    {
        q: "Do you offer ongoing support after launch?",
        a: "Growth and Empire plans include monthly optimization, new feature rollouts and priority response. Think of me as your fractional CTO — on tap whenever you need.",
    },
    {
        q: "What tools and stack do you use?",
        a: "React, Next.js, Tailwind, FastAPI/Node, MongoDB/Postgres, OpenAI, Claude, Gemini, ElevenLabs, Twilio, Stripe, and whatever best fits your use case. You own everything we build — no lock-in.",
    },
    {
        q: "What's your pricing — really?",
        a: "Transparent. Starter starts at ₹3K/mo. Growth is ₹9K one-time + ₹4.9K/mo. Empire is scoped to your needs. Most clients see a 3-10x return within 90 days — that's the honest benchmark.",
    },
];

export default function FAQ() {
    const [open, setOpen] = useState(0);

    return (
        <section
            id="faq"
            className="relative py-28 md:py-36 px-6 md:px-10"
            data-testid="faq-section"
        >
            <div className="max-w-4xl mx-auto">
                <SectionHeader
                    overline="Questions"
                    title="Answers, not sales pitches."
                    sub="The straight talk most agencies won't give you."
                    align="center"
                />

                <div className="mt-16 space-y-3">
                    {FAQS.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.4, delay: i * 0.04 }}
                            className={`rounded-2xl overflow-hidden transition-colors ${
                                open === i
                                    ? "glass-strong border border-[#00D18F]/30"
                                    : "glass border border-white/8 hover:border-white/15"
                            }`}
                            data-testid={`faq-item-${i}`}
                        >
                            <button
                                onClick={() => setOpen(open === i ? -1 : i)}
                                className="w-full px-5 md:px-7 py-5 flex items-center justify-between gap-4 text-left"
                                data-testid={`faq-trigger-${i}`}
                            >
                                <span className="font-display text-base md:text-lg font-medium text-white tracking-tight">
                                    {item.q}
                                </span>
                                <motion.div
                                    animate={{ rotate: open === i ? 45 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    className={`flex-shrink-0 w-8 h-8 rounded-full grid place-items-center border ${
                                        open === i
                                            ? "border-[#00D18F]/50 bg-[#00D18F]/15"
                                            : "border-white/15 bg-white/5"
                                    }`}
                                >
                                    <Plus size={16} className={open === i ? "text-[#00D18F]" : "text-white/70"} />
                                </motion.div>
                            </button>
                            <AnimatePresence initial={false}>
                                {open === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <p className="px-5 md:px-7 pb-6 text-[#8A8F98] leading-relaxed text-[15px]">
                                            {item.a}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
