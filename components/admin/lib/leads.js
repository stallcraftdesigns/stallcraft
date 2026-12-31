import { toDate } from "./dates.js";

/** A lead with no status came from a repeat submission, so nobody has handled it. */
export function leadStatus(lead) {
  return String(lead.status || "new").trim().toLowerCase();
}

export const isNew = (lead) => leadStatus(lead) === "new";

export function sortNewestFirst(leads) {
  const time = (lead) => toDate(lead.createdOn)?.getTime() ?? 0;
  return [...leads].sort((a, b) => time(b) - time(a));
}

// "Brand: Acme", but not "https://..." and not a sentence with a colon in it.
const DETAIL_LINE = /^\s*([A-Za-z][A-Za-z /&-]{1,24}?)\s*:\s*(?!\/\/)(\S.*)$/;

/**
 * Splits an enquiry into the labelled lines it opens with ("Brand: Acme") and
 * the free text after them. Only the opening block counts, so a colon later in
 * the message stays where the customer wrote it.
 */
export function parseBrief(message) {
  const lines = String(message ?? "").split(/\r?\n/);
  const details = [];
  let index = 0;
  for (; index < lines.length; index++) {
    if (!lines[index].trim()) continue;
    const match = lines[index].match(DETAIL_LINE);
    if (!match || match[1].trim().split(/\s+/).length > 3) break;
    details.push({ label: match[1].trim(), value: match[2].trim() });
  }
  return { details, text: lines.slice(index).join("\n").trim() };
}

/** One line for the list: the brand and stall if given, otherwise the message. */
export function briefSummary(message) {
  const { details, text } = parseBrief(message);
  return details.length ? details.map((d) => d.value).join(", ") : text.replace(/\s+/g, " ");
}

/**
 * Reads a rectangular footprint out of a "Size" line, such as "9 x 6 m" or
 * "20ft by 10ft". Returns null for anything else, e.g. "36 sqm", rather than guess.
 */
export function parseFootprint(value) {
  const unit = "(m|mtrs?|met(?:er|re)s?|ft|feet|foot|')?";
  const match = String(value ?? "").trim().match(
    new RegExp(`^(\\d+(?:\\.\\d+)?)\\s*${unit}\\s*(?:x|×|\\*|by)\\s*(\\d+(?:\\.\\d+)?)\\s*${unit}\\.?$`, "i")
  );
  if (!match) return null;
  const width = Number(match[1]);
  const depth = Number(match[3]);
  if (Math.min(width, depth) < 1 || Math.max(width, depth) > 200) return null;
  const written = (match[4] || match[2] || "").toLowerCase();
  const name = !written ? "" : written.startsWith("m") ? "m" : "ft";
  return { width, depth, unit: name, area: Math.round(width * depth * 10) / 10 };
}

export function matchesSearch(lead, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const text = [lead.name, lead.email, lead.phoneNo, lead.message].join(" ").toLowerCase();
  const digits = String(lead.phoneNo ?? "").replace(/\D/g, "");
  return words.every((word) => text.includes(word) || (/^\+?[\d-]{4,}$/.test(word) && digits.includes(word.replace(/\D/g, ""))));
}

export function telHref(phone) {
  const number = String(phone ?? "").replace(/[^\d+]/g, "");
  return number.replace(/\D/g, "").length >= 7 ? `tel:${number}` : null;
}

/** WhatsApp needs a country code; a bare 10-digit number is taken as Indian. */
export function whatsappHref(phone, name) {
  const raw = String(phone ?? "").trim();
  let digits = raw.replace(/\D/g, "");
  if (!raw.startsWith("+")) {
    digits = digits.replace(/^0+/, "");
    if (digits.length === 10) digits = `91${digits}`;
  }
  if (digits.length < 11 || digits.length > 15) return null;
  const firstName = String(name ?? "").trim().split(/\s+/)[0];
  const text = `Hello${firstName ? ` ${firstName}` : ""}, thank you for your enquiry to StallCraft Designs.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function mailHref(email) {
  const address = String(email ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) return null;
  // Encoded so that an address like "a@b.com?bcc=..." cannot add headers.
  const to = encodeURIComponent(address).replace("%40", "@");
  return `mailto:${to}?subject=${encodeURIComponent("Your enquiry to StallCraft Designs")}`;
}
