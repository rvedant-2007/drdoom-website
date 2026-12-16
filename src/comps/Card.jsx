import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Card(props) {
    const card = useRef(null);

    useGSAP(() => {
        gsap.fromTo(
            card.current,
            {
                clipPath: "polygon(25% 30%, 80% 28%, 89% 68%, 15% 69%)",
                borderRadius: "22px",
                scale: 1.2,
            },
            {
                clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                borderRadius: "0px",
                scale: 1,
                duration: 0.9,
                ease: "power1.out",
                scrollTrigger: {
                    trigger: card.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play reverse play reverse",
                },
            },
        );
    });

    return (
        <div
            ref={card}
            style={{ backgroundImage: `url(/img/${props.img})` }}
            className="bg-contain bg-center h-screen w-full relative"
        >
            <div className="flex flex-col items-center absolute bottom-6 left-1/2 -translate-x-1/2 text-base text-text-second text-shadow-text-first">
                <h1 className="font-sub-sp">{props.heading}</h1>
                <h1 className="font-body font-bold">{props.title}</h1>
                <h1 className="font-sub-sp">{props.body}</h1>
            </div>
        </div>
    );
}
