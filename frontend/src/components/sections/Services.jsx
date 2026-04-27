import React, { useRef } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./PainToPower";
import {
    PhoneCall,
    Layers,
    MessageCircle,
    Rocket,
    Workflow,
    LineChart,
    Palette,
    LifeBuoy,
} from "lucide-react";

const SERVICES = [
    {
        icon: PhoneCall,
        title: "AI Voice Agents",
        desc: "Answers calls, books leads, handles FAQs — 24/7.",
        size: "lg:col-span-2 lg:row-span-2",
        accent: "emerald",
    },
    {
        icon: Layers,
        title: "Premium Websites",
        desc: "Luxury, fast, conversion-focused websites.",
        size: "lg:col-span-2",
        accent: "blue",
    },
    {
        icon: MessageCircle,
        title: "WhatsApp Automation",
        desc: "Instant follow-ups & reminders that convert.",
        size: "lg:col-span-2",
        accent: "emerald",
    },
    {
        icon: Rocket,
        title: "Startup Launch Pack",
        desc: "From idea to live product — fast.",
        size: "lg:col-span-2",
        accent: "blue",
    },
    {
        icon: Workflow,
        title: "Business Systems",
        desc: "Save hours every week with smart workflows.",
        size: "lg:col-span-2",
        accent: "emerald",
    },
    {
        icon: LineChart,
        title: "Growth Strategy",
        desc: "Better offers, funnels, and customer flow.",
        size: "lg:col-span-2",
        accent: "blue",
    },
    {
        icon: Palette,
        title: "Rebranding",
        desc: "Modernize your online presence.",
        size: "lg:col-span-2",
        accent: "emerald",
    },
    {
        icon: LifeBuoy,
        title: "Ongoing Tech Partner",
        desc: "Your one-call solution, always on standby.",
        size: "lg:col-span-2",
        accent: "blue",
    },
];

export default function Services() {
    return (
        <section
            id="services"
            className="relative py-28 md:py-36 px-6 md:px-10"
            data-testid="services-section"
        >
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    overline="What I Build"
                    title="Built To Make You Look Bigger Than You Are"
                    sub="Eight ways to compress months of work into weeks — without hiring a team."
                />

                <div
                    className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 auto-rows-[180px] gap-4 md:gap-5"
                    data-testid="services-bento-grid"
                >
                    {SERVICES.map((s, i) => (
                        <BentoCard key={i} {...s} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function BentoCard({ icon: Icon, title, desc, size, accent, index }) {
    const ref = useRef(null);
    const accentColor = accent === "emerald" ? "#00D18F" : "#00BFFF";

    const onMove = (e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={onMove}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: index * 0.05 }}
            whileHover={{ y: -4 }}
            className={`bento-card group rounded-2xl p-6 md:p-7 border border-white/10 overflow-hidden ${size}`}
            data-testid={`service-card-${index}`}
        >
            <div className="flex flex-col h-full justify-between">
                <div
                    className="w-11 h-11 rounded-xl grid place-items-center transition-all"
                    style={{
                        backgroundColor: `${accentColor}1A`,
                        border: `1px solid ${accentColor}40`,
                    }}
                >
                    <Icon size={20} style={{ color: accentColor }} />
                </div>
                <div>
                    <h3 className="font-display text-xl md:text-[22px] font-semibold text-white tracking-tight">
                        {title}
                    </h3>
                    <p className="mt-2 text-sm text-[#8A8F98] leading-relaxed">
                        {desc}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
