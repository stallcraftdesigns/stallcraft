"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { site } from "@/lib/site";
import { useBrand } from "./brand";
import { WhatsAppIcon } from "./ContactLinks";

const KEY = "whatsappNote";
const LINES = ["Got a show coming up?", "Send us your stall size.", "Let’s plan it on WhatsApp."];
const seen = () => { try { return sessionStorage.getItem(KEY); } catch { return "blocked"; } };
const markSeen = () => { try { sessionStorage.setItem(KEY, "seen"); } catch { /* storage blocked: shows again next page */ } };
const START_MS = 3500;
const TYPE_MS = 55;
const ERASE_MS = 22;
const HOLD_MS = 1700;

// A WhatsApp button in the corner. Its note types itself once per visit and stays until closed.
export default function WhatsAppFloat() {
  const name = useBrand().name.trim();
  const [note, setNote] = useState(null);
  const [typing, setTyping] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (seen()) return undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer;
    const step = (line, length, erasing) => {
      const text = LINES[line];
      setNote(text.slice(0, length));
      setTyping(true);
      if (erasing && length === 0) timer = setTimeout(step, TYPE_MS, line + 1, 1, false);
      else if (erasing) timer = setTimeout(step, ERASE_MS, line, length - 1, true);
      else if (length < text.length) timer = setTimeout(step, TYPE_MS, line, length + 1, false);
      else if (line < LINES.length - 1) timer = setTimeout(step, HOLD_MS, line, length - 1, true);
      else finish();
    };
    const finish = () => {
      setNote(LINES.at(-1));
      setTyping(false);
      markSeen();
    };
    timer = setTimeout(() => (still ? finish() : step(0, 1, false)), START_MS);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    markSeen();
    setClosed(true);
  };

  const message = `Hi StallCraft Designs, ${name ? `this is ${name}. We` : "I"} would like a quote for an exhibition stall.\nShow and city: \nStall size: `;
  const href = `${site.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div className="wa">
      {note !== null && !closed && (
        <div className="wa__note">
          <a href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
            {note}{typing && <i />}
          </a>
          <button type="button" aria-label="Close WhatsApp message" onClick={close}><X aria-hidden="true" /></button>
        </div>
      )}
      <a className="wa__button" href={href} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp">
        <span aria-hidden="true">WhatsApp us</span>
        <WhatsAppIcon />
      </a>
    </div>
  );
}
