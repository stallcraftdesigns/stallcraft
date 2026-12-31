"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { useBrand } from "./brand";
import { WhatsAppIcon } from "./ContactLinks";
import Loop from "./Loop";

// The hall doors open as the visitor reaches the end of the page.
export default function Closing({ title }) {
  const name = useBrand().name.trim();
  const heading = title || (name ? `${name}, when do the doors open?` : "When do the doors open?");

  return (
    <section className="closing stage">
      <Loop name="doors" once />
      <div className="wrap">
        <h2>{heading}</h2>
        <p>Tell us the show, the dates and the plot. We will come back with ideas and a price.</p>
        <div className="actions">
          <Link href="/contact" className="btn btn--orange">Get a quote</Link>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--line"><WhatsAppIcon />Message us on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
