import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

import { Card } from "./Card";

export function Manifesto() {
    const cont = useRef(null);

    useGSAP(
        () => {
            gsap.from(".slide-up", {
                y: 40,
                opacity: 0,
                scale: 0.8,
                transformOrigin: "bottom center",
                duration: 0.6,
                delay: 0.1,
                stagger: 0.15,
                ease: "power1.inOut",
                scrollTrigger: {
                    trigger: ".slide-up",
                    start: "top 75%",
                },
            });
        },
        { scope: cont },
    );

    return (
        <section
            ref={cont}
            className="min-h-screen w-full relative overflow-hidden"
        >
            <div className="h-screen w-full relative flex items-center justify-center bg-bg-first">
                <span className="font-body text-4xl xl:text-7xl flex flex-col gap-4 tracking-wide items-center justify-center">
                    <h1 className="slide-up">A BETTER WORLD.</h1>
                    <h1 className="slide-up">BY FORCE, IF NECESSARY.</h1>
                </span>
            </div>
            <div>
                <Card
                    img="doctor-doom-07.png"
                    heading="01 / SECURITY"
                    title="ABSOLUTE PEACE."
                    body="Nobody fights. Nobody dares."
                    
                />
                <Card
                    img="doctor-doom-05.png"
                    heading="02 / TECHNOLOGY"
                    title="LIMITLESS ENERGY."
                    body="Powered by genius. His."
                />
                <Card
                    img="doctor-doom-08.png"
                    heading="03 / ECONOMY"
                    title="ZERO POVERTY."
                    body="Everyone serves a purpose. His."
                />
                <Card
                    img="doctor-doom-06-2.png"
                    heading="04 / EMPLOYMENT"
                    title="JOBS FOR ALL."
                    body="Resignation is not an option."
                />
            </div>
        </section>
    );
}
