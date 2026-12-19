import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

import { useRef } from "react";

export function Footer() {
    const cont = useRef(null);

    useGSAP(
        () => {
            gsap.from(".slide-up", {
                y: 40,
                opacity: 0,
                scale: 0.8,
                transformOrigin: "bottom center",
                stagger: 0.1,
                duration: 0.5,
                ease: "power1.inOut",
                scrollTrigger: {
                    trigger: ".slide-up",
                    start: "top 70%",
                },
            });
        },
        { scope: cont },
    );

    return (
        <footer ref={cont} className="h-svh min-h-svh w-full relative bg-hero-bg">
            <div className="h-full w-full flex flex-col items-center justify-center gap-8 px-4 text-center">
                <span className="font-hero text-5xl xl:text-9xl tracking-wider text-text-second font-bold">
                    <h1 className="slide-up">DOOM</h1>
                </span>
                <span className="font-body font-extralight text-lg sm:text-2xl xl:text-4xl tracking-wide text-text-second flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-6">
                    <h1 className="slide-up">ORDER.</h1>
                    <h1 className="slide-up">POWER.</h1>
                    <h1 className="slide-up">PEACE.</h1>
                </span>
            </div>
        </footer>
    );
}
