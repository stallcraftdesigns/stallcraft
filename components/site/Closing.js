"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { useBrand } from "./brand";

export default function Closing({ title }) {
  const name = useBrand().name.trim();
  const heading = title || (name ? `${name}, when do the doors open?` : "When do the doors open?");

  return (
    <section className="closing">
      <div className="closing__photo"><Image src="/brand/stall-mccormick.jpg" alt="" fill sizes="100vw" /></div>
      <svg className="wide" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path className="sweep-orange" d="M0 0H60C82 30 78 74 48 100H0Z" />
        <path className="sweep-ink" d="M0 0H56C75 30 72 74 45 100H0Z" /></svg>
      <svg className="tall" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="sweep-orange" d="M0 90V70C30 8 70 6 100 40V90Z" />
        <path className="sweep-ink" d="M0 100V70C30 28 70 26 100 40V100Z" />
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
