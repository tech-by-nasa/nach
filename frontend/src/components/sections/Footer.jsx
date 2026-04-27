import React from "react";
import Logo from "@/components/brand/Logo";
import { MessageCircle, Linkedin, Globe } from "lucide-react";

export default function Footer() {
    return (
        <footer className="relative px-6 md:px-10 pt-16 pb-10 border-t border-white/5" data-testid="footer">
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
                        <FooterLink icon={Linkedin} href="https://www.linkedin.com/in/naga-1998c76/" label="LinkedIn" testid="footer-linkedin" />
                        <FooterLink icon={MessageCircle} href="https://wa.me/447741439003" label="WhatsApp · +44 7741 439003" testid="footer-whatsapp" />
                        <FooterLink icon={Globe} href="https://tech-by-nasa.github.io/portfolio/" label="Portfolio" testid="footer-portfolio" />
                    </ul>
                </div>

                <div>
                    <div className="text-xs uppercase tracking-[0.22em] text-white/40 mb-4">
                        Sitemap
                    </div>
                    <ul className="space-y-2.5 text-sm">
                        <li>
                            <a
                                href="/blog"
                                className="text-white/60 hover:text-[#00D18F] transition-colors"
                            >
                                Blog
                            </a>
                        </li>
                        {["Services", "AI Demo", "Pricing", "Results", "Contact"].map((n) => (
                            <li key={n}>
                                <button
                                    onClick={() =>
                                        document
                                            .getElementById(n.toLowerCase().replace(" ", "-"))
                                            ?.scrollIntoView({ behavior: "smooth" })
                                    }
                                    className="text-white/60 hover:text-[#00D18F] transition-colors"
                                >
                                    {n}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="mt-14 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
                <span>© {new Date().getFullYear()} NACH Tech Solutions. All rights reserved.</span>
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
