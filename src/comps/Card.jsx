import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Card(props) {
    const card = useRef(null);

    useGSAP(
        () => {
            const t1 = gsap.timeline({
                scrollTrigger: {
                    trigger: card.current,
                    start: "top 50%",
                    end: "bottom 50%",
                    toggleActions: "play reverse play reverse",
                },
            });

            t1.fromTo(
                card.current,
                {
                    clipPath: "polygon(25% 30%, 80% 28%, 89% 68%, 15% 69%)",
                    scale: 1.2,
                },
                {
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                    scale: 1,
                    duration: 0.6,
                    ease: "power1.inOut",
                },
            ).from(
                ".slide-up-text",
                {
                    y: 40,
                    opacity: 0,
                    scale: 0.8,
                    transformOrigin: "bottom center",
                    duration: 0.6,
                    stagger: 0.1,
                    ease: "power1.inOut",
                },
            );
        },
        { scope: card },
    );

    return (
        <div
            ref={card}
            style={{ backgroundImage: `url(/img/${props.img})` }}
            className="xl:bg-contain bg-cover bg-center h-screen w-full relative"
        >
            <div className="flex flex-col items-center text-center absolute bottom-6 left-1/2 -translate-x-1/2 text-base text-text-second text-shadow-xs text-shadow-text-first">
                <h1 className="slide-up-text font-sub-sp">{props.heading}</h1>
                <h1 className="slide-up-text font-body font-bold">
                    {props.title}
                </h1>
                <h1 className="slide-up-text font-sub-sp">{props.body}</h1>
            </div>
        </div>
    );
}
