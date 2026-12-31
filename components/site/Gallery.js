"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { workTypes } from "@/lib/site";
import IconButton from "./IconButton";
import { Flip, gsap, useGSAP } from "./gsap";

export default function Gallery({ work }) {
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState(null);
  const grid = useRef(null);
  const dialog = useRef(null);
  const before = useRef(null);

  const kinds = Object.keys(workTypes).filter((type) => work.some((item) => item.type === type));
  const shown = filter === "all" ? work : work.filter((item) => item.type === filter);
  const index = shown.findIndex((item) => item.id === openId);
  const current = shown[index];

  // Home page links open a specific stall
  useEffect(() => {
    const view = new URLSearchParams(window.location.search).get("view");
    if (work.some((item) => item.id === view)) setOpenId(view);
  }, [work]);

  useEffect(() => {
    if (!dialog.current) return; // nothing to show in an empty gallery
    if (current && !dialog.current.open) dialog.current.showModal();
    if (!current && dialog.current.open) dialog.current.close();
  }, [current]);

  const choose = (next) => {
    before.current = Flip.getState(grid.current.children);
    setFilter(next);
  };

  useGSAP(() => {
    if (!before.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    Flip.from(before.current, {
      targets: grid.current.children,
      duration: 0.6,
      ease: "power3.inOut",
      onEnter: (items) => gsap.fromTo(items, { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.2 }),
    });
  }, { dependencies: [filter], scope: grid });

  const move = (step) => setOpenId(shown[(index + step + shown.length) % shown.length].id);
  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  };

  if (!work.length) {
    return <p className="empty">Our project photos are not loading right now. You can see recent stalls on our Instagram, or ask us to send examples close to your brief.</p>;
  }

  return (
    <>
      {kinds.length > 1 && (
        <div className="filters" role="group" aria-label="Filter by type">
          <button type="button" aria-pressed={filter === "all"} onClick={() => choose("all")}>Everything</button>
          {kinds.map((type) => (
            <button key={type} type="button" aria-pressed={filter === type} onClick={() => choose(type)}>{workTypes[type]}</button>
          ))}
        </div>
      )}
      <ul ref={grid} className="gallery">
        {shown.map((item) => (
          <li key={item.id} data-flip-id={item.id}>
            <button type="button" onClick={() => setOpenId(item.id)}>
              <Image src={item.image} alt="" width={900} height={600} quality={90} sizes="(min-width: 900px) 33vw, 100vw" />
              <strong>{item.title || "Exhibition stall"}</strong>
              <span>{workTypes[item.type] || workTypes.other}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label={current?.title || "Stall photo"}
        data-lenis-prevent
        onClose={() => setOpenId(null)}
        onKeyDown={onKeyDown}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        {current && (
          <div className="viewer__body">
            <Image key={current.id} src={current.image} alt={current.title || "Exhibition stall"} width={1500} height={1000} quality={90} sizes="92vw" />
            <div className="viewer__bar">
              <p><strong>{current.title}</strong> <span>{workTypes[current.type] || workTypes.other}</span></p>
              <IconButton icon={ChevronLeft} label="Previous" className="icon-btn--back" onClick={() => move(-1)} />
              <IconButton icon={ChevronRight} label="Next" onClick={() => move(1)} />
              <IconButton icon={X} label="Close" className="icon-btn--orange" onClick={() => dialog.current.close()} />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
