"use client";

import { useRef } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { gsap, useGSAP } from "./gsap";
import { useBrand } from "./brand";

const queue = [[120, 1.1, 0], [176, 1, 1], [262, 1.18, 2], [322, 1.05, 3], [430, 1.2, 0], [486, 1.1, 2], [600, 1.05, 1], [664, 1.2, 3], [742, 1, 0]];
const skin = ["#b77d55", "#e3b48f", "#8a5a3b", "#d29b72"];

// The hall doors swing open as the visitor reaches the end of the page.
export default function Closing({ title }) {
  const root = useRef(null);
  const name = useBrand().name.trim();
  const heading = title || (name ? `${name}, when do the doors open?` : "When do the doors open?");

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 60%", end: "bottom bottom", scrub: 0.8 } })
        .from(".door--left", { scaleX: 1, ease: "none" }, 0)
        .from(".door--right", { scaleX: 1, ease: "none" }, 0)
        .from(".doors__light", { scaleX: 0.02, opacity: 0, ease: "none" }, 0)
        .from(".doors__inside", { y: 40, ease: "none" }, 0);
    });
  }, { scope: root });

  return (
    <section ref={root} className="closing">
      <svg className="doors" viewBox="0 0 860 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <clipPath id="doorway"><path d="M150 480V90H710V480Z" /></clipPath>
        <path d="M0 0H860V480H0Z" fill="#15181b" /><path d="M0 480H860V640H0Z" fill="#0e1012" />
        <path d="M0 120H860M0 240H860M0 360H860" stroke="#1f2428" strokeWidth="2" />
        <path className="doors__light" d="M150 480H710L860 640H0Z" fill="#f36823" />
        <g clipPath="url(#doorway)">
          <path d="M150 90H710V480H150Z" fill="#f36823" />
          <g className="doors__inside">
            <path d="M150 170H710M150 130H710M250 90L190 170M610 90L670 170M430 90V170" stroke="#b8430a" strokeWidth="5" />
            <path d="M170 480V330H250V480ZM270 480V290H380V310H290V480ZM600 480V260H640V480ZM655 480V350H710V480Z" fill="#b8430a" />
            <path d="M330 480C330 370 390 270 540 250C460 300 430 370 428 480Z" fill="#fff" />
            <ellipse cx="478" cy="262" rx="86" ry="20" fill="#dfe2e3" /><path d="M392 262V312A86 20 0 0 0 564 312V262A86 20 0 0 1 392 262Z" fill="#fff" />
            <path d="M520 480V415H620V480Z" fill="#07080a" /><path d="M512 405H628V418H512Z" fill="#fff" />
          </g>
          <g className="door door--left"><path d="M150 90H430V480H150Z" fill="#dfe2e3" /><path d="M175 120H405V270H175ZM175 295H405V455H175Z" fill="#c9cfd2" /><path d="M398 262H410V322H398Z" fill="#07080a" /></g>
          <g className="door door--right"><path d="M430 90H710V480H430Z" fill="#dfe2e3" /><path d="M455 120H685V270H455ZM455 295H685V455H455Z" fill="#c9cfd2" /><path d="M450 262H462V322H450Z" fill="#07080a" /></g>
        </g>
        <path d="M142 484V82H718V484" fill="none" stroke="#fff" strokeWidth="10" />
        <path d="M250 18H610V70H610Q610 70 586 70H250Z" fill="#fff" />
        <text x="430" y="46" textAnchor="middle" dominantBaseline="central" fontSize={name.length > 12 ? 26 : 32} fontWeight="800" fill="#07080a">{name || "Main hall"}</text>
        {queue.map(([x, s, tone]) => (
          <g key={x} transform={`translate(${x} ${540 + s * 30}) scale(${s})`}>
            <ellipse rx="22" ry="7" fill="#000" opacity="0.4" /><path d="M-17 0V-74A17 17 0 0 1 17 -74V0Z" fill={tone % 2 ? "#fff" : "#07080a"} /><circle cy="-106" r="13" fill={skin[tone]} />
          </g>
        ))}
      </svg>
      <div className="wrap">
        <h2>{heading}</h2>
        <p>Tell us the show, the dates and the plot. We will come back with ideas and a price.</p>
        <div className="actions">
          <Link href="/contact" className="btn btn--orange">Get a quote</Link>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--line">Message us on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
