"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";

// Aisle carpet: it unrolls across the page as you scroll.
export default function Carpet() {
  const root = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scrollTrigger = { trigger: root.current, start: "top 85%", end: "center 50%", scrub: 0.6 };
      gsap.timeline({ scrollTrigger })
        .fromTo(".carpet__run", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none" }, 0)
        .fromTo(".carpet__roll", { left: "0%", scaleX: 1 }, { left: "100%", scaleX: 0.35, ease: "none" }, 0);
    });
  }, { scope: root });

  return (
    <section ref={root} className="carpet">
      <div className="carpet__run">
        <p className="wrap">Over 1,500 stalls built, for more than 1,000 clients, across 50 venues.</p>
      </div>
      <div className="carpet__roll" aria-hidden="true" />
    </section>
  );
}
