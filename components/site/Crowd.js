"use client";

import { useEffect, useRef } from "react";
import { createCrowd } from "./crowdScene";
import { useBrand } from "./brand";
import BrandBar from "./BrandBar";

export default function Crowd() {
  const canvas = useRef(null);
  const scene = useRef(null);
  const brand = useBrand();

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scene.current = createCrowd(canvas.current, {
      still,
      focus: (width) => (width < 900 ? { x: 0.5, y: 0.81, unit: Math.max(15, width / 24) } : { x: 0.68, y: 0.56, unit: Math.min(38, width / 46) }),
    });
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? scene.current.play() : scene.current.pause()), { threshold: 0.15 });
    observer.observe(canvas.current);
    return () => {
      observer.disconnect();
      scene.current.dispose();
    };
  }, []);

  useEffect(() => scene.current?.setBrand(brand), [brand]);

  return (
    <section className="crowd" aria-labelledby="crowd-title">
      <canvas ref={canvas} aria-hidden="true" />
      <div className="wrap">
        <h2 id="crowd-title">Every hall has a hundred stalls. Be the one they cross it for.</h2>
        <p>Type your brand and pick your colour. Then watch which way the crowd walks.</p>
        <BrandBar label="Your brand" />
      </div>
    </section>
  );
}
