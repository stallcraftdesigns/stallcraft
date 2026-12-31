"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { workTypes } from "@/lib/site";
import IconButton from "./IconButton";

export default function WorkAisle({ work }) {
  const track = useRef(null);
  if (!work.length) return null;

  const walk = (direction) => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current.scrollBy({ left: direction * track.current.clientWidth * 0.7, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <section className="section aisle" aria-labelledby="work-title">
      <div className="wrap aisle__head">
        <h2 id="work-title">Walk the aisle</h2>
        <div className="actions">
          <IconButton icon={ChevronLeft} label="Back" className="icon-btn--back" onClick={() => walk(-1)} />
          <IconButton icon={ChevronRight} label="Next" onClick={() => walk(1)} />
        </div>
      </div>
      <ul ref={track} className="aisle__track" tabIndex={0} aria-label="Recent stalls">
        {work.map((item) => (
          <li key={item.id}>
            <Link href={`/portfolio?view=${item.id}`}>
              <Image src={item.image} alt="" width={900} height={600} quality={90} sizes="(min-width: 900px) 35rem, 84vw" />
              <strong>{item.title || "Exhibition stall"}</strong>
              <span>{workTypes[item.type] || workTypes.other}</span>
            </Link>
          </li>
        ))}
        <li className="aisle__end"><Link href="/portfolio">See all our work</Link></li>
      </ul>
    </section>
  );
}
