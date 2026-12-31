"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "./gsap";

// Smooth scrolling, photos that uncover behind a curved edge, and the drifting hall plan.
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

      // The hall plan drifts slower than the page, like a floor seen from above.
      // One tile is 75rem tall, so the shift wraps there without a jump.
      const hall = document.querySelector(".hall");
      const tile = 75 * parseFloat(getComputedStyle(document.documentElement).fontSize);
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => { hall.style.transform = `translate3d(0, ${-((self.scroll() * 0.7) % tile)}px, 0)`; },
      });
      gsap.utils.toArray(".planner, .quotes").forEach((el) => {
        gsap.fromTo(
          el,
          { "--drift": "-60px" },
          { "--drift": "120px", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    });
    return () => media.revert();
  }, [pathname]);

  return null;
}
