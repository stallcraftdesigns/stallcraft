"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import IconButton from "./IconButton";

// A rendered 3D scene from public/loops. The still shows first and stays for people who prefer less motion.
// `once` plays the scene a single time and holds its last frame.
export default function Loop({ name, once = false, priority = false }) {
  const video = useRef(null);
  const [allowed, setAllowed] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAllowed(!query.matches && !navigator.connection?.saveData);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!allowed || !el) return undefined;
    if (stopped) { el.pause(); return undefined; }
    // Playing is refused in some battery-saving modes; the still remains in that case.
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !el.ended) el.play().catch(() => {});
      else el.pause();
    }, { threshold: once ? 0.45 : 0.1 });
    watch.observe(el);
    return () => watch.disconnect();
  }, [allowed, stopped, once]);

  return (
    <div className="loop">
      <Image src={`/loops/${name}.jpg`} alt="" fill priority={priority} quality={90} sizes="(min-width: 900px) max(100vw, 1620px), 170vw" />
      {allowed && (
        <video ref={video} className={ready || once ? "is-ready" : ""} muted playsInline loop={!once} preload={once ? "auto" : "metadata"} aria-hidden="true" tabIndex={-1} onPlaying={() => setReady(true)}>
          <source src={`/loops/${name}.webm`} type="video/webm" />
          <source src={`/loops/${name}.mp4`} type="video/mp4" />
        </video>
      )}
      {allowed && !once && <IconButton icon={stopped ? Play : Pause} label={stopped ? "Play animation" : "Pause animation"} className="loop__toggle" onClick={() => setStopped(!stopped)} />}
    </div>
  );
}
