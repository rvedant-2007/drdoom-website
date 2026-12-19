import React from "react";
import { useReveal } from "./shared";

export function Latveria() {
    const scene = useReveal();
    return (
        <section ref={scene} className="dv dv-scene dv-land">
            <img
                className="dv-art"
                loading="lazy"
                decoding="async"
                src="/img/latveria.png"
                alt="Latveria"
            />
            <div className="dv-copy">
                <p data-line className="dv-label">
                    05 / The blueprint
                </p>
                <h2 data-line className="dv-title">
                    Latveria.
                </h2>
                <p data-line className="dv-body">
                    The world, done right.
                </p>
            </div>
        </section>
    );}
