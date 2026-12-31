"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "./gsap";

// Smooth scrolling, photos that uncover behind a curved edge, and the slow drift of the background.
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const lenis = new Lenis({ anchors: true });
      const tick = (time) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => media.revert();
  }, []);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray("[data-sweep]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "ellipse(0% 90% at 0% 60%)" },
          {
            clipPath: "ellipse(150% 160% at 0% 60%)",
            duration: 1.3,
            ease: "power3.inOut",
            clearProps: "clipPath",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      // The background moves far slower than the page, so the content reads as sitting in front of it.
      gsap.fromTo(".hall", { yPercent: 0 }, { yPercent: -12, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: true } });
    });
    return () => media.revert();
  }, [pathname]);

  return null;
}
