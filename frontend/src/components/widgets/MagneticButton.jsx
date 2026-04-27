import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function MagneticButton({
    children,
    onClick,
    variant = "primary",
    className = "",
    pulse = false,
    testid,
    type = "button",
    ...rest
}) {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 220, damping: 18 });
    const sy = useSpring(y, { stiffness: 220, damping: 18 });

    const handleMove = (e) => {
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
    };
    const reset = () => {
        x.set(0);
        y.set(0);
    };

    const VARIANTS = {
        primary: "bg-[#00D18F] text-[#0B0B0D] hover:bg-[#00E89E] glow-emerald",
        ghost:
            "bg-white/5 text-white border border-white/15 hover:bg-white/10 hover:border-white/25",
        outline:
            "bg-transparent text-white border border-white/20 hover:border-[#00D18F]/60 hover:text-[#00D18F]",
    };
    const styles = VARIANTS[variant] || VARIANTS.primary;

    return (
        <motion.button
            ref={ref}
            type={type}
            data-testid={testid}
            onClick={onClick}
            onMouseMove={handleMove}
            onMouseLeave={reset}
            style={{ x: sx, y: sy }}
            className={`magnetic-btn relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-medium text-[15px] tracking-tight transition-colors duration-200 ${styles} ${pulse ? "animate-pulse-glow" : ""} ${className}`}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            {...rest}
        >
            {children}
        </motion.button>
    );
}
