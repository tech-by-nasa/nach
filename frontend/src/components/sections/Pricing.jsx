import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./PainToPower";
import MagneticButton from "@/components/widgets/MagneticButton";
import { Check, Sparkles } from "lucide-react";

const TIERS = [
    {
        id: "starter",
        name: "Starter",
        tagline: "Get found. Get leads.",
        price: "£29.99",
        suffix: "/mo",
        features: [
            "Premium landing page",
            "Lead capture form",
            "Mobile responsive",
            "Basic analytics",
            "1 round of revisions",
        ],
        highlight: false,
    },
    {
        id: "growth",
        name: "Growth",
        tagline: "Look bigger. Move faster.",
        price: "£89.99",
        suffix: "setup + £49.99/mo",
        features: [
            "Full premium website",
            "AI chat agent",
            "WhatsApp automation",
            "Lead routing & CRM",
            "Email sequences",
            "Priority support",
        ],
        highlight: true,
        badge: "Most Picked",
    },
    {
        id: "empire",
        name: "Empire",
        tagline: "Build a machine.",
        price: "Custom",
        suffix: "scoped to you",
        features: [
            "Everything in Growth",
            "AI Voice Agent (24/7)",
            "Sales funnels",
            "Custom systems & integrations",
            "Ongoing tech partner",
            "Direct line to founder",
        ],
        highlight: false,
    },
];

export default function Pricing() {
    return (
        <section
            id="pricing"
            className="relative py-28 md:py-36 px-6 md:px-10"
            data-testid="pricing-section"
        >
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    overline="Pricing"
                    title="Three Ways To Upgrade Your Business"
                    sub="Pick a starting point. Scale into anything. No surprises, no inflated retainers."
                />

                <div
                    className="mt-16 grid md:grid-cols-3 gap-5 md:gap-6"
                    data-testid="pricing-cards-container"
                >
                    {TIERS.map((t, i) => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.08 }}
                            className={`relative rounded-3xl p-7 md:p-8 flex flex-col ${
                                t.highlight
                                    ? "glass-strong border border-[#00D18F]/40 glow-emerald lg:scale-[1.04]"
                                    : "glass border border-white/10"
                            }`}
                            data-testid={`pricing-tier-${t.id}`}
                        >
                            {t.highlight && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-gradient-to-r from-[#00D18F] to-[#00BFFF] text-[#0B0B0D]">
                                    <Sparkles size={12} /> {t.badge}
                                </div>
                            )}

                            <div>
                                <div className="text-xs uppercase tracking-[0.22em] text-[#00D18F]">
                                    {t.name}
                                </div>
                                <div className="mt-3 font-display text-4xl font-bold text-white tracking-tighter">
                                    {t.price}
                                </div>
                                <div className="text-xs text-white/50 mt-1">{t.suffix}</div>
                                <div className="mt-3 text-white/70 text-sm">{t.tagline}</div>
                            </div>

                            <div className="my-6 h-px bg-white/8" />

                            <ul className="space-y-3 flex-1">
                                {t.features.map((f, k) => (
                                    <li key={k} className="flex items-start gap-3 text-sm">
                                        <Check
                                            size={16}
                                            className={`flex-shrink-0 mt-0.5 ${
                                                t.highlight ? "text-[#00D18F]" : "text-white/60"
                                            }`}
                                        />
                                        <span className="text-white/85">{f}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-7">
                                <MagneticButton
                                    testid={`pricing-cta-${t.id}`}
                                    variant={t.highlight ? "primary" : "ghost"}
                                    onClick={() =>
                                        document
                                            .getElementById("contact")
                                            ?.scrollIntoView({ behavior: "smooth" })
                                    }
                                    className="w-full"
                                >
                                    Get Custom Quote
                                </MagneticButton>
                            </div>
                        </motion.div>
                    ))}
                </div>
                <div
                    className="mt-10 md:mt-12 flex flex-wrap justify-center gap-3 md:gap-4"
                    data-testid="pricing-trust-row"
                >
                    {[
                        "100% Founder-Led",
                        "NDA-Ready",
                        "14-Day Satisfaction Guarantee",
                        "You Own Everything",
                        "No Lock-in",
                    ].map((t) => (
                        <span
                            key={t}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs md:text-sm text-white/80"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00D18F]" />
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
