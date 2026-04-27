import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CursorTrail() {
    const [pos, setPos] = useState({ x: -200, y: -200 });
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        if (window.matchMedia("(pointer: coarse)").matches) return;
        setEnabled(true);
        const handler = (e) => setPos({ x: e.clientX, y: e.clientY });
        window.addEventListener("mousemove", handler);
        return () => window.removeEventListener("mousemove", handler);
    }, []);

    if (!enabled) return null;

    return (
        <motion.div
            className="pointer-events-none fixed z-[60] h-[420px] w-[420px] rounded-full"
            animate={{ x: pos.x - 210, y: pos.y - 210 }}
            transition={{ type: "spring", stiffness: 80, damping: 20, mass: 0.6 }}
            style={{
                background:
                    "radial-gradient(circle, rgba(0,209,143,0.10) 0%, rgba(0,191,255,0.06) 40%, transparent 70%)",
                mixBlendMode: "screen",
            }}
            aria-hidden
        />
    );
}
