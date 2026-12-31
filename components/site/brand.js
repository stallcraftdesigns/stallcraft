"use client";

import { useSyncExternalStore } from "react";

// The brand a visitor types is shared by every drawing on the site and by the quote form.
// It stays in this browser tab until they send an enquiry.
const KEY = "stall-brand";
// Shown on the drawings until the visitor types a name: a client whose stall we built.
export const PLACEHOLDER = "McCormick";
export const blank = { name: "", color: "#f36823" };
const listeners = new Set();
let current = null;

function read() {
  if (!current) {
    current = blank;
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY));
      if (saved && /^#[0-9a-f]{6}$/i.test(saved.color)) current = { name: String(saved.name || "").slice(0, 18), color: saved.color };
    } catch { /* storage blocked: start blank */ }
  }
  return current;
}

export function setBrand(change) {
  current = { ...read(), ...change };
  try { sessionStorage.setItem(KEY, JSON.stringify(current)); } catch { /* keep it for this page only */ }
  listeners.forEach((listener) => listener());
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useBrand = () => useSyncExternalStore(subscribe, read, () => blank);
export const signText = (brand) => brand.name.trim() || PLACEHOLDER;

export function textOn(color) {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? "#07080a" : "#ffffff";
}
