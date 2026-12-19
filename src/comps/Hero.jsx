import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Seal, useReveal } from "./shared";

const assets = [
    "doctor-doom-04 (1).png",
    "doctor-doom-06.png",
    "doctor-doom-07.png",
    "doctor-doom-05.png",
    "doctor-doom-08.png",
    "doctor-doom-06-2.png",
    "latveria.png",
];

export function Hero() {
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState("loading");
    const overlay = useRef(null);

    useLayoutEffect(() => {
        if (phase === "done") return;
        const root = document.documentElement;
        const previous = root.style.overflow;
        root.style.overflow = "hidden";
        return () => {
            root.style.overflow = previous;
        };
    }, [phase === "done"]);

    useLayoutEffect(() => {
        let active = true;
        let count = 0;
        let pause;
        const finish = () => {
            if (!active) return;
            active = false;
            clearTimeout(limit);
            setProgress(100);
            pause = setTimeout(() => setPhase("reveal"), 350);
        };
        const limit = setTimeout(finish, 10000);
        const tick = () => {
            if (!active) return;
            count++;
            setProgress(Math.round((100 * count) / (assets.length + 1)));
            if (count === assets.length + 1) finish();
        };
        const images = assets.map((name) => {
            const image = new Image();
            image.onload = image.onerror = tick;
            image.src = "/img/" + name;
            return image;
        });
        Promise.resolve(document.fonts?.ready).then(tick, tick);
        return () => {
            active = false;
            clearTimeout(limit);
            clearTimeout(pause);
            images.forEach((image) => {
                image.onload = image.onerror = null;
            });
        };
    }, []);

    useLayoutEffect(() => {
        if (phase === "done") return;
        const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        const ctx = gsap.context(() => {
            if (phase === "loading") {
                if (!reduced)
                    gsap.to("[data-word]", {
                        opacity: 0.55,
                        duration: 0.8,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    });
                return;
            }
            gsap.timeline({ onComplete: () => setPhase("done") })
                .to("[data-meter]", { opacity: 0, duration: 0.15 })
                .to(
                    "[data-word]",
                    {
                        scale: reduced ? 1 : 45,
                        transformOrigin: "42% 50%",
                        duration: reduced ? 0.15 : 1,
                        ease: "power3.inOut",
                    },
                    0,
                )
                .to(
                    overlay.current,
                    { opacity: 0, duration: reduced ? 0.15 : 0.55 },
                    reduced ? 0 : 0.35,
                );
        }, overlay);
        return () => ctx.revert();
    }, [phase]);

    return (
        <>
            {phase !== "loading" && <CampaignHero />}
            {phase !== "done" && (
                <div
                    ref={overlay}
                    style={{
                        position: "fixed",
                        inset: 0,
                        zIndex: 9999,
                        overflow: "hidden",
                        display: "grid",
                        placeItems: "center",
                        background: "#030b09",
                        color: "#dfbf83",
                        touchAction: "none",
                    }}
                >
                    <div
                        data-word
                        style={{
                            font: "bold 16vmin Georgia, serif",
                            letterSpacing: ".1em",
                            willChange: "transform, opacity",
                        }}
                    >
                        DOOM
                    </div>
                    <div
                        data-meter
                        role="progressbar"
                        aria-label="Loading"
                        aria-valuenow={progress}
                        style={{
                            position: "absolute",
                            bottom: "10%",
                            width: "min(62vw, 300px)",
                            textAlign: "center",
                            font: "12px monospace",
                            letterSpacing: ".2em",
                        }}
                    >
                        <div
                            style={{
                                height: 2,
                                background: "#dfbf8333",
                                marginBottom: 14,
                            }}
                        >
                            <div
                                style={{
                                    height: "100%",
                                    background: "currentColor",
                                    transformOrigin: "left",
                                    transform: `scaleX(${progress / 100})`,
                                    transition: "transform .25s ease-out",
                                }}
                            />
                        </div>
                        {progress}%
                    </div>
                </div>
            )}
        </>
    );
}

function CampaignHero() {
    const hero = useReveal(true);
    const portrait = useReveal();
    useLayoutEffect(() => {
        const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => cancelAnimationFrame(frame);
    }, []);
    return (
        <>
            <section className="dv dv-scene dv-hero" ref={hero}>
                <img
                    className="dv-art"
                    src="/img/doctor-doom-04 (1).png"
                    fetchPriority="high"
                    alt="Doctor Doom"
                />
                <div className="dv-mast dv-label">
                    <Seal />
                    Office of Victor von Doom
                </div>
                <div className="dv-copy">
                    <p data-line className="dv-label">
                        One planet. One ruler. Zero excuses.
                    </p>
                    <h1 className="dv-title">
                        <span data-line>Make Earth</span>
                        <span data-line>
                            <em>Doom</em> again.
                        </span>
                    </h1>
                    <a data-line className="dv-link" href="#manifesto">
                        Read the manifesto <span>↓</span>
                    </a>
                </div>
            </section>
            <section className="dv dv-split" ref={portrait}>
                <figure>
                    <img src="/img/doctor-doom-06.png" alt="Victor von Doom" />
                </figure>
                <div className="dv-copy">
                    <p data-line className="dv-label">
                        Victor von Doom &nbsp; / &nbsp; Latveria
                    </p>
                    <h2 className="dv-title">
                        <span data-line>Not a hero.</span>
                        <em data-line>Something better.</em>
                    </h2>
                </div>
            </section>
        </>
    );
}
