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
                        {/* Founder photo */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#14161A] via-[#0B0B0D] to-[#14161A]" />
                        <img
                            src="https://customer-assets.emergentagent.com/job_luxury-automation-3/artifacts/5w7bsz8m_695ca991-714c-452d-ba46-7c079fec2b6f.jpeg"
                            alt="Naga Sarath Chandra, Founder of NACH Tech Solutions"
                            className="absolute inset-0 w-full h-full object-cover"
                            style={{ objectPosition: "50% 45%", filter: "contrast(1.08) saturate(1.02)" }}
                            data-testid="founder-photo"
                        />
                        {/* Top fade for legibility with background */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background:
                                    "radial-gradient(120% 80% at 50% 0%, transparent 40%, rgba(11,11,13,0.55) 100%)",
                            }}
                        />
                        {/* Emerald accent ring */}
                        <div
                            className="absolute inset-0 pointer-events-none rounded-3xl"
                            style={{
                                boxShadow:
                                    "inset 0 0 0 1px rgba(0,209,143,0.18), inset 0 -80px 120px -40px rgba(0,209,143,0.15)",
                            }}
                        />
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
