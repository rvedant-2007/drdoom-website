import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./campaign.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function useReveal(intro = false) {
    const root = useRef(null);
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                const node = root.current;
                gsap.from(node.querySelectorAll("[data-line]"), {
                    y: 26,
                    opacity: 0,
                    duration: 0.85,
                    stagger: 0.11,
                    ease: "power3.out",
                    scrollTrigger: intro
                        ? undefined
                        : {
                              trigger: node,
                              start: "top 78%",
                              once: true,
                          },
                });
            });
            return () => mm.revert();
        },
        { scope: root },
    );
    return root;
}

export function Seal() {
    return (
        <svg
            aria-hidden="true"
            width="44"
            height="52"
            viewBox="0 0 44 52"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.3"
        >
            <path d="M22 2 41 10V32L22 50 3 32V10Z M22 7 36 13V30L22 44 8 30V13Z" />
            <path
                d="M15 15H23L30 21V28L23 35H15L18 32V18Z M21 18V32L27 27V22Z"
                fill="currentColor"
                fillRule="evenodd"
                stroke="none"
            />
        </svg>
    );
}
