"use client";

import { useState } from "react";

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
          <button type="button" className="btn btn--line" onClick={() => move(-1)}>Previous</button>
          <button type="button" className="btn btn--line" onClick={() => move(1)}>Next</button>
          <span>{active + 1} of {quotes.length}</span>
        </div>
      )}
      </div>
    </section>
  );
}
