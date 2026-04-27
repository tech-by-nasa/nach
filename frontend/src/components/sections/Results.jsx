import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SectionHeader } from "./PainToPower";

const STATS = [
    { num: 300, suffix: "%", label: "Faster Response Time", prefix: "+" },
    { num: 40, suffix: "%", label: "More Bookings", prefix: "+" },
    { num: 24, suffix: "/7", label: "Always Available", prefix: "" },
    { num: 10, suffix: "X", label: "Better First Impression", prefix: "" },
];

const TESTIMONIALS = [
    { q: "NACH made us look premium overnight.", a: "Maya R.", role: "Clinic Owner" },
    { q: "Our leads doubled after launch.", a: "James T.", role: "Real Estate" },
    { q: "The AI receptionist is insane.", a: "Priya K.", role: "Salon Founder" },
    { q: "Sarath built the system we couldn't hire for.", a: "Daniel M.", role: "Startup CEO" },
    { q: "Best money I spent this year.", a: "Aisha O.", role: "Restaurant" },
    { q: "Looks like a $5M company. Costs nothing close.", a: "Rohan P.", role: "Consultant" },
];

export default function Results() {
    return (
        <section
            id="results"
            className="relative py-28 md:py-36 px-6 md:px-10 overflow-hidden"
            data-testid="results-section"
        >
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    overline="The Numbers"
                    title="Built For Outcomes. Measured In Money."
                    sub="Every system shipped is engineered to move a number that matters."
                />

                <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {STATS.map((s, i) => (
                        <StatCard key={i} {...s} delay={i * 0.08} />
                    ))}
                </div>

                {/* Testimonial marquee */}
                <div className="mt-20 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0B0B0D] to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0B0B0D] to-transparent z-10 pointer-events-none" />
                    <div className="flex gap-5 animate-[marquee_40s_linear_infinite]" style={{ width: "max-content" }}>
                        {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
                            <div
                                key={i}
                                className="glass rounded-2xl p-6 w-[340px] flex-shrink-0"
                                data-testid={`testimonial-card-${i}`}
                            >
                                <p className="font-display text-lg text-white leading-snug">
                                    "{t.q}"
                                </p>
                                <div className="mt-4 flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00D18F] to-[#00BFFF] grid place-items-center text-[#0B0B0D] font-bold text-sm">
                                        {t.a[0]}
                                    </div>
                                    <div>
                                        <div className="text-sm text-white">{t.a}</div>
                                        <div className="text-xs text-white/50">{t.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
        </section>
    );
}

function StatCard({ num, suffix, label, prefix, delay }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [val, setVal] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const dur = 1400;
        const start = performance.now();
        const tick = (t) => {
            const p = Math.min((t - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(num * eased));
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, [inView, num]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="glass rounded-2xl p-7 md:p-8 relative overflow-hidden"
            data-testid={`stat-card-${num}`}
        >
            <div className="font-display text-5xl md:text-6xl font-bold tracking-tighter">
                <span className="text-gradient-emerald">
                    {prefix}
                    {val}
                    {suffix}
                </span>
            </div>
            <div className="mt-3 text-sm text-[#8A8F98]">{label}</div>
        </motion.div>
    );
}
