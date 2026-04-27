import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./PainToPower";
import {
    UtensilsCrossed,
    Stethoscope,
    Building2,
    Scissors,
    Rocket,
    Briefcase,
    Camera,
    ShoppingBag,
    Store,
    GraduationCap,
    Users,
    Building,
} from "lucide-react";

const INDUSTRIES = [
    { icon: UtensilsCrossed, label: "Restaurants" },
    { icon: Stethoscope, label: "Clinics" },
    { icon: Building2, label: "Real Estate" },
    { icon: Scissors, label: "Salons" },
    { icon: Rocket, label: "Startups" },
    { icon: Briefcase, label: "Consultants" },
    { icon: Camera, label: "Creators" },
    { icon: ShoppingBag, label: "Ecommerce" },
    { icon: Store, label: "Local Shops" },
    { icon: GraduationCap, label: "Coaches" },
    { icon: Users, label: "Agencies" },
    { icon: Building, label: "Corporate Teams" },
];

export default function Industries() {
    return (
        <section className="relative py-28 md:py-36 px-6 md:px-10" data-testid="industries-section">
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    overline="Who It's For"
                    title="Built For Anyone Serious About Growth"
                    sub="If your business has customers, calls, bookings, or a website — NACH makes it move faster."
                />

                <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
                    {INDUSTRIES.map((it, i) => (
                        <motion.div
                            key={it.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.04 }}
                            whileHover={{ y: -4, borderColor: "rgba(0,209,143,0.4)" }}
                            className="glass rounded-2xl p-5 md:p-6 flex flex-col items-center justify-center gap-3 cursor-default group"
                            data-testid={`industry-${it.label.toLowerCase().replace(/\s/g, "-")}`}
                        >
                            <div className="w-11 h-11 rounded-xl bg-white/5 grid place-items-center group-hover:bg-[#00D18F]/15 transition-colors">
                                <it.icon size={20} className="text-white/70 group-hover:text-[#00D18F] transition-colors" />
                            </div>
                            <span className="text-sm text-white/80 text-center">{it.label}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
