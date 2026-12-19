import React from "react";
import { useReveal } from "./shared";

export function Card({ img, heading, title, body, flip = false }) {
    const card = useReveal();
    return (
        <article
            ref={card}
            className={`dv dv-split dv-policy ${flip ? "dv-flip" : ""}`}
        >
            <figure>
                <img loading="lazy" decoding="async" src={`/img/${img}`} alt="" />
            </figure>
            <div className="dv-copy">
                <p data-line className="dv-label">
                    {heading}
                </p>
                <h3 data-line className="dv-title">
                    {title}
                </h3>
                <p data-line className="dv-body">
                    {body}
                </p>
            </div>
        </article>
    );
}