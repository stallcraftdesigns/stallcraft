// Checks on what a request sends. No Next.js here, so the tests can load it on its own.

/** An error whose message is safe to show to the person who made the request. */
export class RequestError extends Error {
  constructor(message, status = 400, errorCode = "BAD_REQUEST") {
    super(message);
    this.status = status;
    this.errorCode = errorCode;
  }
}

/** Returns a trimmed string within the limit. Anything that isn't text is refused, never stored. */
export function text(value, label, { max, required = true, pattern }) {
  if (value == null || value === "") value = "";
  if (typeof value !== "string") throw new RequestError(`${label} must be text.`);
  const clean = value.trim();
  if (!clean && required) throw new RequestError(`${label} is required.`);
  if (clean.length > max) throw new RequestError(`${label} is too long. The limit is ${max} characters.`);
  if (clean && pattern && !pattern.test(clean)) throw new RequestError(`Check the ${label.toLowerCase()}.`);
  return clean;
}

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE = /^\+?[0-9 \-]{10,16}$/;
