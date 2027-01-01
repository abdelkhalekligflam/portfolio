"use client";

import { useState } from "react";

type Side = "interfaces" | "developer" | null;

export default function SplitHero() {
  const [active, setActive] = useState<Side>(null);
  const [tapped, setTapped] = useState<Side>(null);
  const shown = active ?? tapped;
  const seam = shown === "interfaces" ? 78 : shown === "developer" ? 14 : 50;

  const sideProps = (side: Exclude<Side, null>) => ({
    onMouseEnter: () => setActive(side),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(side),
    onBlur: () => setActive(null),
    onClick: () => setTapped((current) => (current === side ? null : side)),
  });

  return (
    <section className="hero" id="top" aria-label="Abdelkhalek Ligflam, front-end developer">
      <button
        type="button"
        className={`hero-side hero-side-left${shown === "developer" ? " is-dimmed" : ""}`}
        aria-label="Interfaces side"
        aria-pressed={tapped === "interfaces"}
        {...sideProps("interfaces")}
      >
        <span className="hero-word">interfaces</span>
        <span className="hero-sub">
          Front-end developer crafting thoughtful, human interfaces.
        </span>
      </button>

      <div className="hero-portrait" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="portrait-layer" src="/portrait-photo.svg" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="portrait-layer portrait-painted"
          src="/portrait-painted.svg"
          alt=""
          style={{ clipPath: `inset(0 ${100 - seam}% 0 0)` }}
        />
      </div>

      <button
        type="button"
        className={`hero-side hero-side-right${shown === "interfaces" ? " is-dimmed" : ""}`}
        aria-label="Developer side"
        aria-pressed={tapped === "developer"}
        {...sideProps("developer")}
      >
        <span className="hero-word">&lt;developer /&gt;</span>
        <span className="hero-sub">
          React, Next.js and TypeScript, clean and scalable code.
        </span>
      </button>
    </section>
  );
}
