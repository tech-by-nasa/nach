import React from "react";
import { motion } from "framer-motion";
import MagneticButton from "@/components/widgets/MagneticButton";

export default function FinalClose() {
    return (
        <section className="relative py-28 md:py-36 px-6 md:px-10 overflow-hidden" data-testid="final-close">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="absolute left-1/2 -translate-x-1/2 -top-20 w-[500px] h-[500px] rounded-full bg-[#00D18F]/15 blur-[140px]" />

            <div className="relative max-w-4xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="font-display text-4xl md:text-6xl font-bold tracking-tighter leading-[1.05] text-gradient-light"
                >
                    Your Competitors Are Delaying.
                    <br />
                    <span className="text-gradient-emerald">You Can Upgrade This Week.</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="mt-10 flex flex-wrap gap-4 justify-center"
                >
                    <MagneticButton
                        testid="final-cta-start"
                        pulse
                        onClick={() =>
                            document
                                .getElementById("contact")
                                ?.scrollIntoView({ behavior: "smooth" })
                        }
                    >
                        Start Project
                    </MagneticButton>
                    <MagneticButton
                        testid="final-cta-book"
                        variant="ghost"
                        onClick={() =>
                            document
                                .getElementById("contact")
                                ?.scrollIntoView({ behavior: "smooth" })
                        }
                    >
                        Book Free Call
                    </MagneticButton>
                </motion.div>
            </div>
        </section>
    );
}
