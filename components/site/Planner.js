"use client";

import { useState } from "react";
import Link from "next/link";
import { stallTypes } from "@/lib/site";
import BrandBar from "./BrandBar";
import StallDrawing from "./StallDrawing";

export default function Planner() {
  const [key, setKey] = useState("corner");
  const [width, setWidth] = useState(6);
  const [depth, setDepth] = useState(6);
  const type = stallTypes.find((item) => item.key === key);

  return (
    <section className="planner" aria-labelledby="planner-title">
      <div className="wrap planner__grid">
        <div>
          <h2 id="planner-title">How much of the aisle is yours?</h2>
          <p>Pick your stall type and size. The drawing is to scale, and so are the people.</p>
          <BrandBar label="Name on the wall" />
          <fieldset className="types">
            <legend>Stall type</legend>
            {stallTypes.map((item) => (
              <label key={item.key}>
                <input type="radio" name="stall-type" value={item.key} checked={key === item.key} onChange={() => setKey(item.key)} />
                <span>{item.name}</span>
              </label>
            ))}
          </fieldset>
          <label className="range">
            <span>Width <output>{width} m</output></span>
            <input type="range" min="2" max="12" value={width} onChange={(event) => setWidth(Number(event.target.value))} />
          </label>
          <label className="range">
            <span>Depth <output>{depth} m</output></span>
            <input type="range" min="2" max="12" value={depth} onChange={(event) => setDepth(Number(event.target.value))} />
          </label>
        </div>
        <div className="planner__plan">
          <StallDrawing type={type} width={width} depth={depth} />
          <div aria-live="polite">
            <h3>{type.name}, {width * depth} sq m, {type.open.length} open {type.open.length === 1 ? "side" : "sides"}</h3>
            <p>{type.note}</p>
          </div>
          <Link className="btn btn--orange" href={`/contact?type=${key}&w=${width}&d=${depth}`}>Get a quote for this plot</Link>
        </div>
      </div>
    </section>
  );
}
