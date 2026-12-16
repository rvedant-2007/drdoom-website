import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const ASSETS_TO_PRELOAD = [
    "/img/doctor-doom-04 (1).png",
    "/img/doctor-doom-06.png",
];

export function PreLoader({ onComplete }) {
    const [progress, setProgress] = useState(0);
    const [done, setDone] = useState(false);

    const containerRef = useRef(null);
    const barRef = useRef(null);
    const textRef = useRef(null);
    const topHalfRef = useRef(null);
    const bottomHalfRef = useRef(null);
    const exitStarted = useRef(false);

    useEffect(() => {
        // 1. Lock scroll while preloader is active
        document.body.style.overflow = "hidden";

        let loadedCount = 0;
        const totalSteps = ASSETS_TO_PRELOAD.length + 1; // images + Google Fonts
        const progressProxy = { value: 0 };

        const updateProgress = () => {
            loadedCount += 1;
            const target = Math.min(100, Math.round((loadedCount / totalSteps) * 100));

            gsap.to(progressProxy, {
                value: target,
                duration: 0.45,
                ease: "power2.out",
                onUpdate: () => {
                    const current = Math.round(progressProxy.value);
                    setProgress(current);
                    if (barRef.current) {
                        gsap.set(barRef.current, { scaleX: current / 100 });
                    }
                },
                onComplete: () => {
                    if (target === 100 && !exitStarted.current) {
                        exitStarted.current = true;
                        triggerExit();
                    }
                },
            });
        };

        const triggerExit = () => {
            const tl = gsap.timeline({
                delay: 0.25,
                onComplete: () => {
                    document.body.style.overflow = "";
                    setDone(true);
                    onComplete?.();
                },
            });

            tl.to(textRef.current, {
                opacity: 0,
                y: -20,
                duration: 0.35,
                ease: "power2.in",
            })
                .to(
                    topHalfRef.current,
                    {
                        yPercent: -100,
                        duration: 0.85,
                        ease: "power4.inOut",
                    },
                    "-=0.1",
                )
                .to(
                    bottomHalfRef.current,
                    {
                        yPercent: 100,
                        duration: 0.85,
                        ease: "power4.inOut",
                    },
                    "<", // Runs at the exact same time as topHalfRef
                );
        };

        // 2. Preload + decode images so there's zero jank when Hero zooms in
        ASSETS_TO_PRELOAD.forEach((src) => {
            const img = new Image();
            img.src = src;
            img.decode()
                .catch(() => {}) // Fallback if decode fails or is unsupported
                .finally(updateProgress);
        });

        // 3. Wait for Google Fonts (font-hero / font-body) so DOOM text doesn't shift
        document.fonts.ready.finally(updateProgress);

        return () => {
            document.body.style.overflow = "";
            gsap.killTweensOf([
                progressProxy,
                textRef.current,
                topHalfRef.current,
                bottomHalfRef.current,
            ]);
        };
    }, [onComplete]);

    if (done) return null;

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-50 pointer-events-auto select-none overflow-hidden"
        >
            {/* Top armored shutter */}
            <div
                ref={topHalfRef}
                className="absolute top-0 left-0 w-full h-1/2 bg-[#0A1912] border-b border-[#C5A059]/25"
            />

            {/* Bottom armored shutter */}
            <div
                ref={bottomHalfRef}
                className="absolute bottom-0 left-0 w-full h-1/2 bg-[#0A1912] border-t border-[#C5A059]/25"
            />

            {/* Center HUD readout */}
            <div
                ref={textRef}
                className="relative z-10 h-full w-full flex flex-col items-center justify-center px-6"
            >
                <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#C5A059] mb-3">
                    Latveria OS // Protocol 04
                </span>

                <div className="font-hero text-5xl md:text-7xl font-bold tracking-wider text-white tabular-nums">
                    {String(progress).padStart(3, "0")}%
                </div>

                {/* Royal gold progress bar */}
                <div className="w-56 md:w-72 h-[2px] bg-white/10 mt-6 overflow-hidden">
                    <div
                        ref={barRef}
                        className="h-full w-full bg-[#C5A059] origin-left scale-x-0"
                    />
                </div>
            </div>
        </div>
    );
}