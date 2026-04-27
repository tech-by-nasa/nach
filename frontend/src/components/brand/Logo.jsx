import React from "react";

// NACH geometric monogram - N+A+C+H merged
export default function Logo({ size = 36, className = "" }) {
    return (
        <div
            className={`flex items-center gap-2.5 ${className}`}
            data-testid="nach-logo"
        >
            <svg
                width={size}
                height={size}
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="NACH"
            >
                <defs>
                    <linearGradient
                        id="nach-grad"
                        x1="0"
                        y1="0"
                        x2="48"
                        y2="48"
                    >
                        <stop offset="0%" stopColor="#00D18F" />
                        <stop offset="100%" stopColor="#00BFFF" />
                    </linearGradient>
                </defs>
                <rect
                    x="1"
                    y="1"
                    width="46"
                    height="46"
                    rx="11"
                    stroke="url(#nach-grad)"
                    strokeWidth="1.5"
                    fill="rgba(20,22,26,0.6)"
                />
                {/* N stroke */}
                <path
                    d="M11 36 V14 L24 32 V14"
                    stroke="url(#nach-grad)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                />
                {/* H crossbar accent */}
                <path
                    d="M30 14 V36 M30 25 H38 M38 14 V36"
                    stroke="#F5F7FA"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                />
                {/* dot accent (A apex) */}
                <circle cx="24" cy="11" r="1.6" fill="#00D18F" />
            </svg>
            <div className="flex flex-col leading-none">
                <span className="font-display text-[15px] font-bold tracking-tight text-white">
                    NACH
                </span>
                <span className="text-[9px] uppercase tracking-[0.22em] text-[#8A8F98]">
                    Tech Solutions
                </span>
            </div>
        </div>
    );
}
