"use client";

import { useId } from "react";
import { setBrand, useBrand } from "./brand";

const swatches = [
  ["#f36823", "Orange"],
  ["#d3202f", "Red"],
  ["#1c57c9", "Blue"],
  ["#0d8a55", "Green"],
  ["#f2b90c", "Yellow"],
];

export default function BrandBar({ label = "Put your name on it" }) {
  const brand = useBrand();
  const id = useId();
  const custom = !swatches.some(([color]) => color === brand.color);

  return (
    <div className="brandbar">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" value={brand.name} maxLength={18} placeholder="Your brand" autoComplete="organization" spellCheck={false} onChange={(event) => setBrand({ name: event.target.value })} />
      <fieldset>
        <legend className="sr">Brand colour</legend>
        {swatches.map(([color, name]) => (
          <button key={color} type="button" style={{ backgroundColor: color }} aria-label={name} aria-pressed={brand.color === color} onClick={() => setBrand({ color })} />
        ))}
        <label className={custom ? "is-custom" : ""} style={custom ? { background: brand.color } : undefined}>
          <span className="sr">Any other colour</span>
          <input type="color" value={brand.color} onChange={(event) => setBrand({ color: event.target.value })} />
        </label>
      </fieldset>
    </div>
  );
}
