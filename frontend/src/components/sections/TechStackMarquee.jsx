import React from "react";
import { motion } from "framer-motion";

const STACK = [
    "React",
    "Next.js",
    "Tailwind",
    "FastAPI",
    "Node",
    "MongoDB",
    "Postgres",
    "OpenAI",
    "Claude",
    "Gemini",
    "ElevenLabs",
    "Twilio",
    "Stripe",
    "Vercel",
    "Cloudflare",
    "AWS",
];

export default function TechStackMarquee() {
    return (
        <section className="relative py-14 px-6 md:px-10 overflow-hidden" data-testid="tech-stack-marquee">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center text-[11px] uppercase tracking-[0.24em] text-white/40 mb-8"
                >
                    Stack · Built With Tools That Ship
                </motion.div>

                <div className="relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0B0B0D] to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0B0B0D] to-transparent z-10 pointer-events-none" />
                    <div
                        className="flex gap-10 md:gap-14 animate-[stack-scroll_38s_linear_infinite]"
                        style={{ width: "max-content" }}
                    >
                        {[...STACK, ...STACK].map((t, i) => (
                            <span
                                key={i}
                                className="font-display text-2xl md:text-3xl font-bold text-white/40 hover:text-[#00D18F] transition-colors tracking-tight whitespace-nowrap cursor-default"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
            <style>{`
        @keyframes stack-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
        </section>
    );
}
