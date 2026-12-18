import React from "react";
import { Seal, useReveal } from "./shared";
import { Card } from "./Card";

const policies = [
    ["07", "Security", "Absolute peace.", "Nobody fights. Nobody dares."],
    ["05", "Technology", "Limitless energy.", "Powered by genius. His."],
    ["08", "Economy", "Zero poverty.", "Everyone serves a purpose. His."],
    ["06-2", "Employment", "Jobs for all.", "Resignation is not an option."],
];

export function Manifesto() {
    const intro = useReveal();
    return (
        <section id="manifesto" aria-label="Manifesto">
            <div className="dv dv-decree" ref={intro}>
                <Seal />
                <p data-line className="dv-label">
                    The manifesto
                </p>
                <h2 className="dv-title">
                    <span data-line>A better world.</span>
                    <em data-line>By force, if necessary.</em>
                </h2>
                <div className="dv-rule" aria-hidden="true">
                    ◆
                </div>
            </div>
            {policies.map(([image, name, title, body], i) => (
                <Card
                    key={name}
                    img={`doctor-doom-${image}.png`}
                    heading={`0${i + 1} / ${name}`}
                    title={title}
                    body={body}
                    flip={i % 2 === 1}
                />
            ))}
        </section>
    );
}
