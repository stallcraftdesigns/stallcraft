"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { useBrand } from "./brand";
import BrandBar from "./BrandBar";

const steps = [
  { title: "Your plot", text: "Send us the size, the open sides and the height limit. We mark out every metre before anyone draws a wall." },
  { title: "The bones", text: "Platform, columns, walls. You see it in 3D now, while moving a wall still means moving a line." },
  { title: "The silhouette", text: "An arch, a ring, a line nobody else in the hall has. People should know it is you before they can read the sign." },
  { title: "The welcome", text: "A counter that does not act like a barrier. A seat for the long conversation. Your best product at eye level." },
  { title: "Doors open", text: "Our crew builds it on site, switches on the lights and hands it over. All you have to do is say hello." },
];

export default function BuildSequence() {
  const root = useRef(null);
  const holder = useRef(null);
  const stall = useRef(null);
  const brand = useBrand();
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);

  useGSAP((_, contextSafe) => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      let scene;
      let cancelled = false;
      const state = { progress: 0 };

      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => setStep(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
      });
      gsap.to(state, {
        progress: 1,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.8 },
        onUpdate: () => scene?.setProgress(state.progress),
      });

      // Three.js is only downloaded when the section is close.
      const observer = new IntersectionObserver(async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          const { createStall } = await import("./stallScene");
          if (cancelled || !holder.current) return;
          scene = await createStall(holder.current);
          if (cancelled) { scene.dispose(); return; }
          stall.current = scene;
          scene.setProgress(state.progress);
          contextSafe(() => setReady(true))();
        } catch (error) {
          console.error("3D stall unavailable, showing the still instead:", error);
        }
      }, { rootMargin: "1200px" });
      observer.observe(root.current);

      return () => {
        cancelled = true;
        observer.disconnect();
        scene?.dispose();
        stall.current = null;
        setReady(false);
      };
    });
  }, { scope: root });

  useEffect(() => {
    if (ready) stall.current?.setBrand(brand);
  }, [brand, ready]);

  return (
    <section ref={root} className="build" aria-labelledby="build-title">
      <div className="build__stage">
        <div className="build__view" aria-hidden="true">
          {!ready && <Image src="/brand/stall-built.webp" alt="" fill quality={90} sizes="(min-width: 900px) 65vw, 140vw" />}
          <div ref={holder} className="build__canvas" />
        </div>
        <div className="wrap build__copy">
          <h2 id="build-title">First a floor plan. Then a crowd.</h2>
          <ol>
            {steps.map((item, index) => (
              <li key={item.title} className={index === step ? "is-active" : ""}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
          {ready && <BrandBar label="Name on the stall" />}
        </div>
      </div>
    </section>
  );
}
