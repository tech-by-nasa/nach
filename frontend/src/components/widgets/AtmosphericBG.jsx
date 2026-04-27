import React, { useEffect, useRef } from "react";

// Billion-dollar atmospheric backdrop: aurora + starfield + vignette + noise
export default function AtmosphericBG() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let w = (canvas.width = window.innerWidth);
        let h = (canvas.height = window.innerHeight);
        let raf;

        const STAR_COUNT = Math.min(120, Math.floor((w * h) / 18000));
        const stars = Array.from({ length: STAR_COUNT }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 1.1 + 0.15,
            a: Math.random() * 0.6 + 0.1,
            speed: Math.random() * 0.015 + 0.004,
            phase: Math.random() * Math.PI * 2,
        }));

        const onResize = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        };
        window.addEventListener("resize", onResize);

        const tick = (t) => {
            ctx.clearRect(0, 0, w, h);
            for (const s of stars) {
                const tw = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(245,247,250,${s.a * tw})`;
                ctx.fill();
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", onResize);
        };
    }, []);

    return (
        <div
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
            aria-hidden
            data-testid="atmospheric-bg"
        >
            {/* Base gradient */}
            <div className="absolute inset-0 bg-[#0B0B0D]" />

            {/* Aurora blobs */}
            <div
                className="absolute -top-1/3 -left-1/4 w-[80vw] h-[80vw] rounded-full blur-[140px] opacity-[0.35]"
                style={{
                    background:
                        "radial-gradient(closest-side, rgba(0,209,143,0.8), rgba(0,209,143,0) 70%)",
                    animation: "aurora 22s ease-in-out infinite alternate",
                }}
            />
            <div
                className="absolute top-[20%] -right-1/4 w-[70vw] h-[70vw] rounded-full blur-[140px] opacity-[0.28]"
                style={{
                    background:
                        "radial-gradient(closest-side, rgba(0,191,255,0.7), rgba(0,191,255,0) 70%)",
                    animation: "aurora2 26s ease-in-out infinite alternate",
                }}
            />
            <div
                className="absolute bottom-[-20%] left-[10%] w-[60vw] h-[60vw] rounded-full blur-[140px] opacity-[0.22]"
                style={{
                    background:
                        "radial-gradient(closest-side, rgba(106,81,255,0.6), rgba(106,81,255,0) 70%)",
                    animation: "aurora 28s ease-in-out infinite alternate-reverse",
                }}
            />

            {/* Starfield */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full opacity-80"
            />

            {/* Subtle moving grid */}
            <div
                className="absolute inset-0 opacity-[0.18]"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                    backgroundSize: "72px 72px",
                    maskImage:
                        "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 80%)",
                    WebkitMaskImage:
                        "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 80%)",
                }}
            />

            {/* Vignette */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.65) 100%)",
                }}
            />

            {/* Fine film grain */}
            <div
                className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
                style={{
                    backgroundImage:
                        "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
                }}
            />

            <style>{`
        @keyframes aurora {
          0% { transform: translate3d(0,0,0) scale(1); }
          50% { transform: translate3d(6vw,-3vh,0) scale(1.08); }
          100% { transform: translate3d(-3vw,4vh,0) scale(0.96); }
        }
        @keyframes aurora2 {
          0% { transform: translate3d(0,0,0) scale(1); }
          50% { transform: translate3d(-5vw,3vh,0) scale(1.05); }
          100% { transform: translate3d(4vw,-4vh,0) scale(0.98); }
        }
      `}</style>
        </div>
    );
}
