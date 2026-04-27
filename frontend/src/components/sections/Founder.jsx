import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./PainToPower";
import { Check, Zap, Crown } from "lucide-react";

export default function Founder() {
    return (
        <section className="relative py-28 md:py-36 px-6 md:px-10 overflow-hidden" data-testid="founder-section">
            <div className="absolute -right-40 top-20 w-[400px] h-[400px] rounded-full bg-[#00BFFF]/10 blur-[120px]" />

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative"
                >
                    <div className="relative w-full max-w-md aspect-[4/5] mx-auto rounded-3xl overflow-hidden glass-strong">
                        {/* Editable founder silhouette */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#14161A] via-[#0B0B0D] to-[#14161A]" />
                        <svg
                            viewBox="0 0 200 250"
                            className="absolute inset-0 w-full h-full"
                            aria-hidden
                        >
                            <defs>
                                <linearGradient id="fg-grad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#00D18F" stopOpacity="0.7" />
                                    <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.3" />
                                </linearGradient>
                            </defs>
                            <circle cx="100" cy="80" r="38" fill="url(#fg-grad)" opacity="0.6" />
                            <path
                                d="M40 250 Q40 160 100 160 Q160 160 160 250 Z"
                                fill="url(#fg-grad)"
                                opacity="0.6"
                            />
                        </svg>
                        <div className="absolute inset-0 grid-bg opacity-40" />
                        <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4">
                            <div className="text-[10px] uppercase tracking-[0.22em] text-[#00D18F]">
                                Founder
                            </div>
                            <div className="font-display text-xl font-semibold text-white mt-1">
                                Naga Sarath Chandra
                            </div>
                            <div className="text-xs text-white/50 mt-0.5">
                                Builder · Strategist · Operator
                            </div>
                        </div>
                    </div>
                </motion.div>

                <div>
                    <SectionHeader
                        overline="About"
                        title="Founder-Led Means Faster Results"
                        sub="NACH Tech Solutions is led directly by Naga Sarath Chandra. No account managers. No confusion. No delays. You work directly with the builder, strategist and operator."
                    />

                    <div className="mt-10 space-y-3">
                        {[
                            { icon: Zap, t: "Direct line — no middlemen, no project managers." },
                            { icon: Check, t: "Ship fast. First version live in days, not months." },
                            { icon: Crown, t: "Premium taste. Every pixel and every flow obsessed over." },
                        ].map((it, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="flex items-start gap-3 glass rounded-xl p-4"
                            >
                                <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-[#00D18F]/15 border border-[#00D18F]/30 grid place-items-center">
                                    <it.icon size={16} className="text-[#00D18F]" />
                                </span>
                                <p className="text-white/85 text-base leading-relaxed">{it.t}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
