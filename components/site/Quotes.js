"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import IconButton from "./IconButton";

export default function Quotes({ quotes }) {
  const [active, setActive] = useState(0);
  if (!quotes.length) return null;
  const quote = quotes[active];
  const move = (step) => setActive((active + step + quotes.length) % quotes.length);

  return (
    <section className="quotes" aria-labelledby="quotes-title">
      <div className="wrap">
      <h2 id="quotes-title">After the show</h2>
      <div aria-live="polite">
        <figure key={quote.id}>
          <blockquote className={quote.message.length > 180 ? "is-long" : ""}>{quote.message}</blockquote>
          <figcaption>{quote.name}{quote.position && <span>{quote.position}</span>}</figcaption>
        </figure>
      </div>
      {quotes.length > 1 && (
        <div className="actions">
          <IconButton icon={ChevronLeft} label="Previous" className="icon-btn--back" onClick={() => move(-1)} />
          <IconButton icon={ChevronRight} label="Next" onClick={() => move(1)} />
          <span>{active + 1} of {quotes.length}</span>
        </div>
      )}
      </div>
    </section>
  );
}
