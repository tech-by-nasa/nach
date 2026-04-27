import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, X, Check } from "lucide-react";

const ROWS = [
    { before: "Missed calls", after: "24/7 AI receptionist" },
    { before: "Slow replies", after: "Instant lead capture" },
    { before: "Ugly website", after: "Luxury, conversion-focused site" },
    { before: "Manual work", after: "Automated systems" },
    { before: "No follow-up", after: "Higher conversions" },
];

export default function PainToPower() {
    return (
        <section className="relative py-28 md:py-36 px-6 md:px-10" data-testid="pain-to-power">
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    overline="Pain → Power"
                    title="Still Running Your Business Like It's 2015?"
                    sub="Most businesses leak money in the gaps. NACH closes them with systems that earn while you sleep."
                />

                <div className="mt-16 grid gap-4 md:gap-6">
                    {ROWS.map((r, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.5, delay: i * 0.07 }}
                            className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch gap-3 md:gap-4"
                            data-testid={`pain-row-${i}`}
                        >
                            <div className="glass rounded-2xl p-5 md:p-6 flex items-center gap-3">
                                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-red-500/10 border border-red-500/20 grid place-items-center">
                                    <X size={16} className="text-red-400" />
                                </span>
                                <div>
                                    <div className="text-[10px] uppercase tracking-[0.22em] text-white/40 mb-0.5">
                                        Before
                                    </div>
                                    <div className="text-white/80 text-base md:text-lg line-through decoration-red-500/40">
                                        {r.before}
                                    </div>
                                </div>
                            </div>

                            <div className="hidden md:grid place-items-center px-4">
                                <ArrowRight className="text-[#00D18F]" size={22} />
                            </div>

                            <div className="relative glass rounded-2xl p-5 md:p-6 flex items-center gap-3 overflow-hidden">
                                <div
                                    className="absolute -inset-px rounded-2xl pointer-events-none"
                                    style={{
                                        background:
                                            "linear-gradient(120deg, rgba(0,209,143,0.18), transparent 60%)",
                                    }}
                                />
                                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-[#00D18F]/15 border border-[#00D18F]/30 grid place-items-center">
                                    <Check size={16} className="text-[#00D18F]" />
                                </span>
                                <div className="relative">
                                    <div className="text-[10px] uppercase tracking-[0.22em] text-[#00D18F] mb-0.5">
                                        After
                                    </div>
                                    <div className="text-white text-base md:text-lg font-medium">
                                        {r.after}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function SectionHeader({ overline, title, sub, align = "left" }) {
    return (
        <div className={align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-xs uppercase tracking-[0.24em] text-[#00D18F] mb-4"
            >
                {overline}
            </motion.div>
            <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-gradient-light leading-[1.05]"
            >
                {title}
            </motion.h2>
            {sub && (
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mt-5 text-[#8A8F98] text-lg leading-relaxed"
                >
                    {sub}
                </motion.p>
            )}
        </div>
    );
}
