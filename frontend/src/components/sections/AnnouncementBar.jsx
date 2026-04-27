import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, X } from "lucide-react";

const MESSAGES = [
    "Now booking March slots — 3 of 5 remaining.",
    "Free 30-min growth audit this week for new inquiries.",
    "AI Voice Agent setup in 7 days or your money back.",
];

export default function AnnouncementBar() {
    const [idx, setIdx] = useState(0);
    const [open, setOpen] = useState(true);

    useEffect(() => {
        const t = setInterval(() => setIdx((i) => (i + 1) % MESSAGES.length), 5000);
        return () => clearInterval(t);
    }, []);

    if (!open) return null;

    return (
        <div
            className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-[#00D18F] via-[#00BFFF] to-[#00D18F] text-[#0B0B0D]"
            data-testid="announcement-bar"
            style={{
                backgroundSize: "200% 100%",
                animation: "shine 8s linear infinite",
            }}
        >
            <div className="max-w-7xl mx-auto px-10 sm:px-12 md:px-14 py-2 flex items-center justify-center gap-3 text-[12px] sm:text-sm font-medium relative">
                <Zap size={14} className="flex-shrink-0" />
                <AnimatePresence mode="wait">
                    <motion.span
                        key={idx}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.35 }}
                        className="text-center"
                    >
                        {MESSAGES[idx]}
                    </motion.span>
                </AnimatePresence>
                <button
                    onClick={() => setOpen(false)}
                    className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-black/10 rounded-md"
                    aria-label="Dismiss"
                    data-testid="announcement-close"
                >
                    <X size={14} />
                </button>
            </div>
            <style>{`
        @keyframes shine {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
      `}</style>
        </div>
    );
}
