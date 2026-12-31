// Run with: node --test components/admin/lib/leads.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { age, toDate } from "./dates.js";
import {
  briefSummary, isNew, mailHref, matchesSearch, parseBrief, parseFootprint, sortNewestFirst, telHref, whatsappHref,
} from "./leads.js";

test("parseBrief separates the opening labelled lines from the message", () => {
  const { details, text } = parseBrief("Brand: Acme\nStall: Island\r\nSize: 6 x 6 m\n\nWe need a stand.\nNote: by May");
  assert.deepEqual(details, [
    { label: "Brand", value: "Acme" },
    { label: "Stall", value: "Island" },
    { label: "Size", value: "6 x 6 m" },
  ]);
  assert.equal(text, "We need a stand.\nNote: by May");
});

test("parseBrief leaves ordinary messages alone", () => {
  for (const message of ["Hello there", "https://example.com", "We would like to know: how much?", "Brand:"]) {
    assert.deepEqual(parseBrief(message), { details: [], text: message });
  }
  assert.deepEqual(parseBrief(undefined), { details: [], text: "" });
});

test("briefSummary fits on one line", () => {
  assert.equal(briefSummary("Brand: Acme\nShow: Plastindia"), "Acme, Plastindia");
  assert.equal(briefSummary("Two\n lines"), "Two lines");
});

test("a lead without a status is new", () => {
  assert.equal(isNew({}), true);
  assert.equal(isNew({ status: "New" }), true);
  assert.equal(isNew({ status: "contacted" }), false);
});

test("sorting handles both date formats and missing dates", () => {
  const sorted = sortNewestFirst([
    { id: "none" }, { id: "iso", createdOn: "2025-01-01T00:00:00Z" }, { id: "fire", createdOn: { _seconds: 1760000000 } },
  ]);
  assert.deepEqual(sorted.map((l) => l.id), ["fire", "iso", "none"]);
  assert.equal(toDate("rubbish"), null);
});

test("search matches every word and ignores phone formatting", () => {
  const lead = { name: "Asha Rao", phoneNo: "+91 98765 43210", message: "Brand: Acme" };
  assert.equal(matchesSearch(lead, "asha acme"), true);
  assert.equal(matchesSearch(lead, "9876543210"), true);
  assert.equal(matchesSearch(lead, "asha other"), false);
  assert.equal(matchesSearch(lead, "  "), true);
});

test("contact links", () => {
  assert.equal(telHref("+91 98765-43210"), "tel:+919876543210");
  assert.equal(telHref("n/a"), null);
  assert.match(whatsappHref("098765 43210", "Asha Rao"), /^https:\/\/wa\.me\/919876543210\?text=Hello%20Asha%2C/);
  assert.match(whatsappHref("+971 50 123 4567"), /^https:\/\/wa\.me\/971501234567\?/);
  assert.equal(whatsappHref("12345"), null);
  assert.equal(mailHref("not an email"), null);
  assert.ok(mailHref("a@b.com?bcc=x@y.com") === null || !mailHref("a@b.com?bcc=x").includes("?bcc"));
});

test("age", () => {
  const now = new Date("2026-01-31T12:00:00Z");
  assert.equal(age(new Date("2026-01-31T11:59:40Z"), now), "Just now");
  assert.equal(age(new Date("2026-01-31T11:00:00Z"), now), "1 hour");
  assert.equal(age(new Date("2026-01-28T11:00:00Z"), now), "3 days");
});

test("parseFootprint reads rectangles and refuses to guess", () => {
  assert.deepEqual(parseFootprint("9 x 6 m"), { width: 9, depth: 6, unit: "m", area: 54 });
  assert.deepEqual(parseFootprint("20ft by 10ft"), { width: 20, depth: 10, unit: "ft", area: 200 });
  assert.deepEqual(parseFootprint("3×2.5"), { width: 3, depth: 2.5, unit: "", area: 7.5 });
  for (const other of ["36 sqm", "6 x 6 or 9 x 6 m", "0 x 5", "about 40", undefined]) assert.equal(parseFootprint(other), null);
});
