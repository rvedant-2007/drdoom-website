import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Hero() {
    const cont = useRef(null);
    const [isLoaded, setIsLoaded] = useState(false);

    // 1. Preload images & wait for fonts before triggering the reveal
    useEffect(() => {
        const images = [
            "/img/doctor-doom-05.png",
            "/img/doctor-doom-06.png",
            "/img/doctor-doom-07.png",
            "/img/doctor-doom-08.png",
            "/img/latveria.png",
            "/img/doctor-doom-04 (1).png",
            "/img/doctor-doom-06.png",
        ];

        const preloadImages = images.map(
            (src) =>
                new Promise((resolve) => {
                    const img = new Image();
                    img.src = src;
                    img.onload = resolve;
                    img.onerror = resolve; // Resolve anyway so a broken path doesn't brick the site
                })
        );

        // Wait for both assets + custom fonts to be ready
        Promise.all([...preloadImages, document.fonts.ready]).then(() => {
            setIsLoaded(true);
        });
    }, []);

    // 2. Lock body scroll while loading / revealing
    useEffect(() => {
        document.body.style.overflow = isLoaded ? "" : "hidden";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isLoaded]);

    // 3. Loader pulse animation (runs only while NOT loaded)
    useGSAP(
        () => {
            if (!isLoaded) {
                gsap.to(".doom-text", {
                    opacity: 0.45,
                    duration: 0.8,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            }
        },
        { scope: cont, dependencies: [isLoaded] }
    );

    // 4. Intro Zoom + ScrollTrigger (runs ONLY once fully loaded)
    useGSAP(
        () => {
            if (!isLoaded) return;

            const mm = gsap.matchMedia();

            gsap.set(".sec-02", {
                clipPath: "inset(0% 0% 0% 0%)",
                xPercent: 0,
                yPercent: 0,
            });

            // Reset opacity cleanly before scaling, then zoom through the "DOOM" mask
            gsap.to(".doom-text", {
                opacity: 1,
                scale: 220,
                transformOrigin: "43% 50%",
                delay: 0.25,
                duration: 1,
                ease: "power2.inOut",
                onComplete: () => {
                    // Hide overlay completely after zoom so it never blocks pointer events
                    gsap.set(".loader-overlay", { display: "none" });
                },
            });

            mm.add(
                { isTab: "(max-width: 1023px)", isPc: "(min-width: 1024px)" },
                (c) => {
                    const { isTab } = c.conditions;

                    const t1 = gsap.timeline({
                        scrollTrigger: {
                            trigger: cont.current,
                            start: "top top",
                            end: "+=100%",
                            scrub: 0.8,
                            pin: true,
                        },
                    });

                    t1.to(".sec-02", {
                        clipPath: isTab
                            ? "inset(32% 38% 48% 32% round 12px)"
                            : "inset(25% 40% 40% 38% round 12px)",
                        ease: "none",
                    })
                        .to(
                            ".sec-02",
                            {
                                xPercent: isTab ? 33 : 37,
                                yPercent: isTab ? 43 : 37,
                                ease: "none",
                            },
                            "-=0.3"
                        )
                        .from(
                            ".slide-up",
                            {
                                y: 40,
                                opacity: 0,
                                duration: 0.4,
                                stagger: 0.15,
                            },
                            "-=0.4"
                        );
                }
            );
        },
        { scope: cont, dependencies: [isLoaded] }
    );

    return (
        <section
            ref={cont}
            className="min-h-screen w-full flex items-center relative overflow-hidden"
        >
            {/* Added pointer-events-none + loader-overlay class */}
            <div className="loader-overlay absolute inset-0 bg-black z-20 text-white mix-blend-multiply pointer-events-none">
                <div className="sec-01 h-screen w-full flex items-center justify-center">
                    <h1 className="doom-text text-7xl md:text-9xl font-hero font-bold tracking-widest z-20">
                        DOOM
                    </h1>
                </div>
            </div>

            <div
                className="sec-02 absolute inset-0 z-10 bg-cover bg-center"
                style={{
                    backgroundImage: 'url("/img/doctor-doom-04 (1).png")',
                }}
            >
                <div className="h-screen w-full flex items-center relative">
                    <span className="absolute top-22 left-1/2 -translate-x-1/2 md:top-18 md:left-8 md:translate-x-0 text-center text-shadow-sm text-shadow-royal-gold font-body tracking-wide text-sm md:text-lg text-text-second">
                        <h1>One planet. One ruler. Zero excuses.</h1>
                    </span>

                    <span className="absolute bottom-8 xl:bottom-4 left-1/2 -translate-x-1/2 md:bottom-18 md:right-0 md:translate-x-0 flex flex-col gap-2 items-center text-center font-hero font-bold tracking-wider text-5xl md:text-7xl text-text-second">
                        <h1>MAKE EARTH</h1>
                        <h1>DOOM AGAIN.</h1>
                    </span>
                </div>
            </div>

            <div className="absolute bg-bg-second h-screen w-full z-0">
                <div className="relative h-full w-full flex items-center">
                    <div className="absolute top-22 xl:top-8 left-4 z-5">
                        <span className="font-body font-bold text-4xl xl:text-5xl">
                            <h1 className="slide-up">NOT A HERO.</h1>
                            <h1 className="slide-up">SOMETHING BETTER.</h1>
                        </span>
                    </div>
                    <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2">
                        <img
                            src="/img/doctor-doom-06.png"
                            alt="Doctor Doom Image"
                            className="object-cover object-center max-h-[60vh] w-auto rounded-xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}