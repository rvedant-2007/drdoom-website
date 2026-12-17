import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Latveria() {
    const cont = useRef(null);

    useGSAP(
        () => {
            const textAni = () =>
                gsap.to(".text-animation", {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    stagger: 0.1,
                    duration: 0.6,
                });

            const textAniRevered = () =>
                gsap.to(".text-animation", {
                    opacity: 0,
                    y: 40,
                    scale: 0.8,
                    stagger: 0.1,
                    duration: 0.6,
                });

            var played = false;

            gsap.set(".text-animation", {
                opacity: 0,
                y: 40,
                scale: 0.8,
                transformOrigin: "bottom center",
            });

            gsap.fromTo(
                ".scale-image",
                {
                    scale: 1.2,
                    transformOrigin: "top center",
                },
                {
                    scale: 1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: cont.current,
                        start: "top top",
                        end: "+=150%",
                        scrub: 0.8,
                        pin: true,
                        onUpdate: (s) => {
                            if (s.progress >= 0.6 && !played) {
                                played = true;
                                textAni();
                            } else if (s.progress < 0.6 && played) {
                                played = false;
                                textAniRevered();
                            }
                        },
                    },
                },
            );
        },
        { scope: cont },
    );

    return (
        <section
            ref={cont}
            className="min-h-screen w-full relative overflow-hidden"
        >
            <div className="absolute h-screen inset-0 z-10">
                <img
                    src="/img/latveria.png"
                    alt="Latveria Image"
                    className="scale-image h-screen w-full object-cover object-[70%_50%] xl:object-center"
                />
            </div>
            <div className="absolute inset-0 h-screen z-20 flex flex-col items-center">
                <h1 className="font-body text-5xl absolute top-12 left-8">
                    04 / THE BLUEPRINT.
                </h1>
                <div className="font-sub flex flex-col gap-4 items-center text-center absolute bottom-4 left-1/2 -translate-x-1/2">
                    <span className="text-shadow-xs text-shadow-text-second">
                        <h1 className="text-animation font-sub-sp text-5xl font-bold">
                            LATVERIA.
                        </h1>
                        <h1 className="text-animation text-3xl">
                            THE WORLD, DONE RIGHT.
                        </h1>
                    </span>
                </div>
            </div>
        </section>
    );
}
