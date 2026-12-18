import React from "react";
import { Seal, useReveal } from "./shared";

export function Hero() {
    const hero = useReveal(true);
    const portrait = useReveal();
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
