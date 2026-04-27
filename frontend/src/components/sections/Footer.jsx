import React from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import Logo from "@/components/brand/Logo";
import { MessageCircle, Linkedin, Globe } from "lucide-react";

const SITEMAP = [
    { label: "Services", id: "services" },
    { label: "AI Demo", id: "ai-demo" },
    { label: "Pricing", id: "pricing" },
    { label: "Results", id: "results" },
    { label: "Contact", id: "contact" },
];

export default function Footer() {
    const navigate = useNavigate();
    const location = useLocation();

    const goToSection = (id) => {
        if (location.pathname === "/") {
            document
                .getElementById(id)
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            navigate("/");
            setTimeout(() => {
                document
                    .getElementById(id)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 150);
        }
    };

    return (
        <footer
            className="relative px-6 md:px-10 pt-16 pb-10 border-t border-white/5"
            data-testid="footer"
        >
            <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 md:gap-16">
                <div>
                    <Logo size={42} />
                    <p className="mt-5 text-white/60 max-w-xs leading-relaxed">
                        One Man. Full Stack Power.
                    </p>
                    <p className="mt-2 text-xs text-white/40">
                        Built for businesses that hate average.
                    </p>
                </div>

                <div>
                    <div className="text-xs uppercase tracking-[0.22em] text-white/40 mb-4">
                        Connect
                    </div>
                    <ul className="space-y-3 text-sm">
                        <FooterLink
                            icon={Linkedin}
                            href="https://www.linkedin.com/in/naga-1998c76/"
                            label="LinkedIn"
                            testid="footer-linkedin"
                        />
                        <FooterLink
                            icon={MessageCircle}
                            href="https://wa.me/447741439003"
                            label="WhatsApp · +44 7741 439003"
                            testid="footer-whatsapp"
                        />
                        <FooterLink
                            icon={Globe}
                            href="https://tech-by-nasa.github.io/portfolio/"
                            label="Portfolio"
                            testid="footer-portfolio"
                        />
                    </ul>
                </div>

                <div>
                    <div className="text-xs uppercase tracking-[0.22em] text-white/40 mb-4">
                        Sitemap
                    </div>
                    <ul className="space-y-2.5 text-sm">
                        <li>
                            <Link
                                to="/blog"
                                className="text-white/60 hover:text-[#00D18F] transition-colors"
                                data-testid="footer-link-blog"
                            >
                                Blog
                            </Link>
                        </li>
                        {SITEMAP.map((item) => (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    onClick={() => goToSection(item.id)}
                                    data-testid={`footer-link-${item.id}`}
                                    className="text-white/60 hover:text-[#00D18F] transition-colors text-left"
                                >
                                    {item.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="mt-14 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40 text-center md:text-left">
                <span>
                    © {new Date().getFullYear()} NACH Tech Solutions. All rights reserved.
                </span>
                <span>Now Apps Can Help.</span>
            </div>
        </footer>
    );
}

function FooterLink({ icon: Icon, href, label, testid }) {
    return (
        <li>
            <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-white/70 hover:text-[#00D18F] transition-colors"
                data-testid={testid}
            >
                <Icon size={15} />
                {label}
            </a>
        </li>
    );
}
