import { SignJWT } from "jose/jwt/sign";
import { jwtVerify } from "jose/jwt/verify";

// Shared by the middleware (Edge runtime) and the API routes (Node), so it uses Web Crypto only.

export const SESSION_COOKIE = "authToken";
const SESSION_SECONDS = 60 * 60 * 24;

/**
 * The signing key is derived from the Firebase private key, which is already a strong secret on
 * every environment. That leaves no second secret to set, and rotating the Firebase key ends all sessions.
 */
async function signingKey() {
  const { private_key: secret } = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT || "{}");
  if (!secret) throw new Error("FIREBASE_SERVICE_ACCOUNT has no private_key, so sessions can't be signed.");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`stallcraft-admin-session:${secret}`));
  return new Uint8Array(digest);
}

export async function createSession(uid) {
  return new SignJWT()
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(uid)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_SECONDS}s`)
    .sign(await signingKey());
}

/** Returns the admin's user id, or null for a missing, expired, altered or foreign token. */
export async function readSession(token) {
  if (!token) return null;
  const key = await signingKey();
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"], requiredClaims: ["sub", "exp"] });
    return payload.sub;
  } catch {
    return null;
  }
}

export const sessionCookie = (token) => ({
  name: SESSION_COOKIE,
  value: token,
  path: "/",
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: token ? SESSION_SECONDS : 0,
});
