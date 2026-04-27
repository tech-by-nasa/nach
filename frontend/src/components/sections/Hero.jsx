import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "@/components/widgets/MagneticButton";
import { Phone, Mail, TrendingUp, MessageSquare, Calendar, Sparkles } from "lucide-react";

const ROTATING = ["Attention.", "Leads.", "Systems.", "AI.", "Growth.", "Authority."];

export default function Hero() {
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setIdx((i) => (i + 1) % ROTATING.length), 2200);
        return () => clearInterval(t);
    }, []);

    const scrollTo = (id) =>
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

    return (
        <section
            id="home"
            className="relative min-h-screen pt-32 pb-20 md:pt-40 overflow-hidden grain"
            data-testid="hero-section"
        >
            {/* Background layers */}
            <div className="absolute inset-0 grid-bg opacity-50" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,209,143,0.18),transparent_55%)]" />
            <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#00BFFF]/10 blur-[120px]" />
            <div className="absolute -top-20 -right-40 w-[500px] h-[500px] rounded-full bg-[#00D18F]/15 blur-[120px]" />

            <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
                {/* Left content */}
                <div className="lg:col-span-7">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs uppercase tracking-[0.22em] text-[#00D18F]"
                    >
                        <Sparkles size={12} />
                        Now Apps Can Help
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="font-display mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tighter text-gradient-light"
                        data-testid="hero-headline"
                    >
                        Your Business Needs
                        <br />
                        More Than{" "}
                        <span className="inline-block relative">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={ROTATING[idx]}
                                    initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
                                    transition={{ duration: 0.45 }}
                                    className="inline-block text-gradient-emerald"
                                >
                                    {ROTATING[idx]}
                                </motion.span>
                            </AnimatePresence>
                        </span>
                        <br />
                        <span className="text-white/60 text-3xl sm:text-4xl lg:text-5xl">
                            It Needs <span className="text-white">NACH.</span>
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.25 }}
                        className="mt-7 text-lg text-[#8A8F98] max-w-xl leading-relaxed"
                    >
                        Premium websites, AI voice agents and automation systems that
                        turn visitors into buyers and chaos into revenue.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.35 }}
                        className="mt-9 flex flex-wrap gap-4"
                    >
                        <MagneticButton
                            testid="hero-cta-audit"
                            pulse
                            onClick={() => scrollTo("contact")}
                        >
                            Get My Free Growth Audit
                        </MagneticButton>
                        <MagneticButton
                            testid="hero-cta-demo"
                            variant="ghost"
                            onClick={() => scrollTo("ai-demo")}
                        >
                            See Live AI Demo
                        </MagneticButton>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.5 }}
                        className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.2em] text-white/50"
                    >
                        <span>Fast Delivery</span>
                        <span className="h-1 w-1 rounded-full bg-[#00D18F]" />
                        <span>Founder Led</span>
                        <span className="h-1 w-1 rounded-full bg-[#00D18F]" />
                        <span>Premium Design</span>
                        <span className="h-1 w-1 rounded-full bg-[#00D18F]" />
                        <span>AI Powered</span>
                    </motion.div>
                </div>

                {/* Right dashboard */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="lg:col-span-5 relative h-[520px]"
                    data-testid="hero-dashboard"
                >
                    <DashCard
                        delay={0}
                        className="absolute top-0 left-0 w-[78%]"
                        icon={<Phone size={16} />}
                        label="AI Calls Today"
                        value="248"
                        delta="+34%"
                        color="emerald"
                    />
                    <DashCard
                        delay={0.4}
                        className="absolute top-[18%] right-0 w-[68%]"
                        icon={<TrendingUp size={16} />}
                        label="Revenue / Mo"
                        value="$48.2K"
                        delta="+62%"
                        color="blue"
                        graph
                    />
                    <DashCard
                        delay={0.8}
                        className="absolute top-[44%] left-[8%] w-[64%]"
                        icon={<MessageSquare size={16} />}
                        label="Auto Replies"
                        value="1,204"
                        delta="+18%"
                        color="emerald"
                    />
                    <DashCard
                        delay={1.2}
                        className="absolute bottom-[5%] right-[5%] w-[70%]"
                        icon={<Calendar size={16} />}
                        label="Bookings Confirmed"
                        value="92"
                        delta="+47%"
                        color="blue"
                    />
                </motion.div>
            </div>
        </section>
    );
}

function DashCard({ icon, label, value, delta, color, className, delay, graph }) {
    const accent = color === "emerald" ? "#00D18F" : "#00BFFF";
    return (
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay }}
            className={`glass-strong rounded-2xl p-5 ${className}`}
            style={{ animation: `float-soft 6s ease-in-out infinite ${delay}s` }}
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white/60 text-xs uppercase tracking-wider">
                    <span style={{ color: accent }}>{icon}</span>
                    {label}
                </div>
                <span
                    className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full"
                    style={{
                        color: accent,
                        backgroundColor: `${accent}1F`,
                    }}
                >
                    {delta}
                </span>
            </div>
            <div className="mt-3 font-display text-3xl font-bold tracking-tight text-white">
                {value}
            </div>
            {graph && (
                <svg viewBox="0 0 200 50" className="mt-3 w-full h-10" aria-hidden>
                    <defs>
                        <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor={accent} stopOpacity="0.5" />
                            <stop offset="100%" stopColor={accent} stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M0 40 L20 30 L40 35 L60 22 L80 26 L100 14 L120 18 L140 8 L160 14 L180 4 L200 10 L200 50 L0 50 Z"
                        fill="url(#g1)"
                    />
                    <path
                        d="M0 40 L20 30 L40 35 L60 22 L80 26 L100 14 L120 18 L140 8 L160 14 L180 4 L200 10"
                        stroke={accent}
                        strokeWidth="1.6"
                        fill="none"
                    />
                </svg>
            )}
        </motion.div>
    );
}
