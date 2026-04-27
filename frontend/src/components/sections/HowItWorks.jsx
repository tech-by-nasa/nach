import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./PainToPower";
import { MessageSquare, Compass, Hammer, Rocket } from "lucide-react";

const STEPS = [
    {
        n: "01",
        icon: MessageSquare,
        title: "Discovery Call",
        desc: "30-minute founder-led audit. We dig into your business, your bottleneck, and where AI + automation multiplies revenue.",
        time: "Day 0",
    },
    {
        n: "02",
        icon: Compass,
        title: "Strategy & Roadmap",
        desc: "You receive a custom plan: what to build, what to automate, the exact stack, timeline and projected outcomes.",
        time: "Day 1-2",
    },
    {
        n: "03",
        icon: Hammer,
        title: "Build & Launch",
        desc: "One builder. Daily updates. Premium site, AI voice agent, automations and integrations shipped in days, not months.",
        time: "Day 3-14",
    },
    {
        n: "04",
        icon: Rocket,
        title: "Scale & Optimize",
        desc: "Weekly data reviews. Iterate on conversion, add new AI workflows, lock-in measurable lifts in leads and bookings.",
        time: "Day 15+",
    },
];

export default function HowItWorks() {
    return (
        <section className="relative py-28 md:py-36 px-6 md:px-10" data-testid="how-it-works-section">
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    overline="The Process"
                    title="From Cold Idea To Live System In Days."
                    sub="A tight, 4-step path. No bloated retainers, no scope creep, no handoffs — just ship."
                />

                <div className="mt-16 relative">
                    {/* Connecting line */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#00D18F]/40 to-transparent hidden lg:block" />

                    <div className="space-y-8 lg:space-y-16">
                        {STEPS.map((s, i) => (
                            <motion.div
                                key={s.n}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{ duration: 0.6, delay: 0.05 }}
                                className={`relative grid lg:grid-cols-2 gap-6 lg:gap-20 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}
                                data-testid={`step-${s.n}`}
                            >
                                {/* Step card */}
                                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                                    <div className="glass-strong rounded-3xl p-7 md:p-8 relative overflow-hidden">
                                        <div
                                            className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl pointer-events-none"
                                            style={{ background: "rgba(0,209,143,0.15)" }}
                                        />
                                        <div className="flex items-center gap-4 mb-5 relative">
                                            <div className="w-14 h-14 rounded-2xl bg-[#00D18F]/15 border border-[#00D18F]/30 grid place-items-center">
                                                <s.icon size={22} className="text-[#00D18F]" />
                                            </div>
                                            <div>
                                                <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#00D18F]">
                                                    {s.time}
                                                </div>
                                                <h3 className="font-display text-2xl font-bold text-white mt-0.5 tracking-tight">
                                                    {s.title}
                                                </h3>
                                            </div>
                                        </div>
                                        <p className="text-[#8A8F98] leading-relaxed">{s.desc}</p>
                                    </div>
                                </div>

                                {/* Big number */}
                                <div className={`hidden lg:flex ${i % 2 === 1 ? "lg:order-1 lg:justify-end" : "lg:justify-start"}`}>
                                    <div className="font-display text-[180px] font-bold leading-none text-gradient-emerald opacity-20 select-none">
                                        {s.n}
                                    </div>
                                </div>

                                {/* Dot on the line (desktop) */}
                                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#00D18F] hidden lg:block top-1/2 -translate-y-1/2 glow-emerald" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
