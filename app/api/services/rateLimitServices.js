import { createHash } from "node:crypto";
import { db } from "../config/firebase";
import { RequestError } from "../utils/validate";

// Counts live in Firestore because each serverless instance has its own memory.

/** Vercel sets x-real-ip itself, so a visitor can't choose it. */
const clientAddress = (req) => req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

// Hashed so that the database holds no plain IP addresses.
const counter = (req, action) =>
  db.collection("rateLimits").doc(createHash("sha256").update(`${action}:${clientAddress(req)}`).digest("hex"));

/** Counts one attempt and refuses it once the address has used up its allowance for the window. */
export async function limit(req, action, { max, minutes }) {
  const ref = counter(req, action);
  const waitMs = await db.runTransaction(async (transaction) => {
    const now = Date.now();
    const saved = (await transaction.get(ref)).data();
    const current = saved && saved.expiresAt.toMillis() > now ? saved : { count: 0, expiresAt: new Date(now + minutes * 60_000) };
    if (current.count >= max) return current.expiresAt.toMillis() - now;
    transaction.set(ref, { count: current.count + 1, expiresAt: current.expiresAt });
    return 0;
  });
  if (!waitMs) return;
  const wait = Math.ceil(waitMs / 60_000);
  const error = new RequestError(`Too many attempts. Try again in ${wait} ${wait === 1 ? "minute" : "minutes"}.`, 429, "TOO_MANY_REQUESTS");
  error.headers = { "Retry-After": String(Math.ceil(waitMs / 1000)) };
  throw error;
}

export const clearLimit = (req, action) => counter(req, action).delete();
