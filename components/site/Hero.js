"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import IconButton from "./IconButton";

const HOLD_MS = 6500;
const fallback = [{ id: "own", title: "McCormick and Bajoria Foods stall built by StallCraft Designs", image: "/brand/stall-mccormick.jpg" }];

export default function Hero({ slides }) {
  const items = slides.length ? slides : fallback;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const several = items.length > 1;

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!several || !playing) return undefined;
    const timer = setInterval(() => setActive((n) => (n + 1) % items.length), HOLD_MS);
    return () => clearInterval(timer);
  }, [several, playing, items.length]);

  return (
    <section className="hero">
      <div className="hero__photos">
        {items.map((slide, index) => (
          <Image
            key={slide.id}
            src={slide.image}
            alt={index === active ? slide.title || "Exhibition stall built by StallCraft Designs" : ""}
            aria-hidden={index !== active}
            className={index === active ? "is-active" : ""}
            fill
            priority={index === 0}
            quality={90}
            // The photo is cropped to a tall frame, so it is drawn wider than the frame itself.
            sizes="(min-width: 900px) max(75vw, 1820px), 180vw"
          />
        ))}
      </div>
      {/* The logo's crescent, scaled up until it holds the headline. */}
      <svg className="hero__sweep hero__sweep--wide" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="sweep-white" d="M0 0H50C66 34 62 72 40 100H0Z" />
        <path className="sweep-orange" d="M0 0H50C60 34 56 72 40 100H0Z" />
      </svg>
      <svg className="hero__sweep hero__sweep--tall" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="sweep-white" d="M0 100V44C30 30 70 28 100 38V100Z" />
        <path className="sweep-orange" d="M0 100V44C30 36 70 33 100 38V100Z" />
      </svg>
      <div className="wrap hero__copy">
        <h1>
          <span><b>Stalls</b></span>
          <span><b>that stop</b></span>
          <span><b>the aisle.</b></span>
        </h1>
        <p>A visitor decides in a few steps whether to stop. We design and build the exhibition stalls, pavilions and mezzanines that decide it for them, in India and abroad.</p>
        <div className="actions">
          <Link href="/contact" className="btn btn--white">Get a quote</Link>
          <Link href="/portfolio" className="btn btn--line">See our work</Link>
        </div>
      </div>
      {several && (
        <div className="hero__controls">
          <IconButton icon={playing ? Pause : Play} label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)} />
          {items.map((slide, index) => (
            <button key={slide.id} type="button" className="dot" aria-label={`Show photo ${index + 1}`} aria-current={index === active} onClick={() => { setActive(index); setPlaying(false); }} />
          ))}
        </div>
      )}
    </section>
  );
}
