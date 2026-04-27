import React, { useEffect, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/components/brand/Logo";
import MagneticButton from "@/components/widgets/MagneticButton";
import { Menu, X } from "lucide-react";

const NAV = [
    { label: "Home", id: "home", route: "/" },
    { label: "Services", id: "services", route: "/" },
    { label: "Results", id: "results", route: "/" },
    { label: "AI Demo", id: "ai-demo", route: "/" },
    { label: "Pricing", id: "pricing", route: "/" },
    { label: "Blog", id: null, route: "/blog" },
    { label: "Contact", id: "contact", route: "/" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleNav = (item) => {
        setOpen(false);
        // Blog → just route
        if (!item.id) {
            navigate(item.route);
            return;
        }
        // Section link: if already on home, scroll; otherwise route to home then scroll
        if (location.pathname === "/") {
            const el = document.getElementById(item.id);
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            navigate(`/#${item.id}`);
            setTimeout(() => {
                document
                    .getElementById(item.id)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 120);
        }
    };

    const handleBookCall = () => {
        setOpen(false);
        if (location.pathname === "/") {
            document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
        } else {
            navigate("/#contact");
            setTimeout(() => {
                document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
            }, 120);
        }
    };

    return (
        <motion.header
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            className={`fixed top-8 sm:top-9 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? "py-3 bg-[#0B0B0D]/70 backdrop-blur-2xl border-b border-white/5"
                    : "py-5 bg-transparent"
            }`}
            data-testid="navbar-container"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
                <Link to="/" aria-label="Home" data-testid="nav-logo-btn">
                    <Logo />
                </Link>

                <nav className="hidden lg:flex items-center gap-1">
                    {NAV.map((n) => (
                        <button
                            key={n.label}
                            onClick={() => handleNav(n)}
                            data-testid={`nav-${n.id || n.label.toLowerCase()}-link`}
                            className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors rounded-full hover:bg-white/5"
                        >
                            {n.label}
                        </button>
                    ))}
                </nav>

                <div className="hidden lg:block">
                    <MagneticButton
                        testid="nav-book-call-btn"
                        onClick={handleBookCall}
                        variant="primary"
                    >
                        Book Free Call →
                    </MagneticButton>
                </div>

                <button
                    onClick={() => setOpen((s) => !s)}
                    className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10"
                    data-testid="nav-mobile-toggle"
                    aria-label="Toggle menu"
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="lg:hidden mx-6 mt-3 p-4 glass-strong rounded-2xl flex flex-col gap-1"
                    >
                        {NAV.map((n) => (
                            <button
                                key={n.label}
                                onClick={() => handleNav(n)}
                                className="text-left px-4 py-3 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-xl"
                            >
                                {n.label}
                            </button>
                        ))}
                        <MagneticButton
                            testid="nav-mobile-book-call"
                            onClick={handleBookCall}
                            className="mt-2"
                        >
                            Book Free Call →
                        </MagneticButton>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
