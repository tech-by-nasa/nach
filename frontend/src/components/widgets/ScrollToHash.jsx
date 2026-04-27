import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Robust hash → scroll: polls for the target section to mount before scrolling.
// Fixes the cross-route nav race where the destination section is not yet in the DOM.
export default function ScrollToHash() {
    const { hash, pathname } = useLocation();

    useEffect(() => {
        if (!hash) return;
        const id = hash.replace(/^#/, "");
        if (!id) return;

        let cancelled = false;
        let attempts = 0;
        const MAX_ATTEMPTS = 40; // ~6s at 150ms cadence

        const tryScroll = () => {
            if (cancelled) return;
            const el = document.getElementById(id);
            if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
                return;
            }
            attempts += 1;
            if (attempts < MAX_ATTEMPTS) {
                setTimeout(tryScroll, 150);
            }
        };

        // Give React a tick to commit before we start polling.
        const t = setTimeout(tryScroll, 50);
        return () => {
            cancelled = true;
            clearTimeout(t);
        };
    }, [hash, pathname]);

    return null;
}
