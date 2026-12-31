"use client";

import { useEffect, useState } from "react";
import { ReachLinks, SocialLinks } from "./ContactLinks";

// Policy text with a contents list beside it that follows the reader.
export default function Legal({ sections, children }) {
  const [current, setCurrent] = useState(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: "-15% 0px -65% 0px" },
    );
    sections.forEach(({ id }) => observer.observe(document.getElementById(id)));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <div className="wrap legal">
      <div className="prose">{children}</div>
      <aside className="legal__side">
        <nav aria-label="On this page">
          <h2>On this page</h2>
          {sections.map(({ id, title }) => <a key={id} href={`#${id}`} aria-current={current === id ? "true" : undefined}>{title}</a>)}
        </nav>
        <div className="legal__ask">
          <h2>Ask us directly</h2>
          <p>If something here is not clear, call or write to us.</p>
          <ReachLinks />
          <SocialLinks />
        </div>
      </aside>
    </div>
  );
}
