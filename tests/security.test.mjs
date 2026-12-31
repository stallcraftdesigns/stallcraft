// Run with: npm test
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { SignJWT } from "jose";
import { hashPassword, verifyPassword } from "../app/api/utils/password.js";
import { EMAIL, PHONE, text } from "../app/api/utils/validate.js";
import { createSession, readSession } from "../lib/session.js";

const useKey = (key) => { process.env.FIREBASE_SERVICE_ACCOUNT = JSON.stringify({ private_key: key }); };

test("every API handler needs an admin login, except the ones listed here", () => {
  const open = ["auth/route.js POST", "auth/route.js DELETE", "leads/route.js POST", "testimonials/route.js POST"];
  const found = [];
  let handlers = 0;
  for (const file of globSync("app/api/**/route.js")) {
    for (const [, method, guard] of readFileSync(file, "utf8").matchAll(/^export (?:async function|const) ([A-Z]+)(?: = (withAdmin)\()?/gm)) {
      handlers++;
      if (!guard) found.push(`${file.replaceAll("\\", "/").replace("app/api/routes/", "")} ${method}`);
    }
  }
  assert.equal(handlers, 32);
  assert.deepEqual(found.sort(), open.sort());
});

test("a password only matches its own hash, and the hash doesn't contain it", async () => {
  const hash = await hashPassword("correct horse");
  assert.ok(!hash.includes("correct horse"));
  assert.notEqual(hash, await hashPassword("correct horse"));
  assert.equal(await verifyPassword("correct horse", hash), true);
  assert.equal(await verifyPassword("correct horsf", hash), false);
  for (const broken of ["", undefined, "plain", "scrypt$1$1$1$$"]) assert.equal(await verifyPassword("x", broken), false);
});

test("only a session we signed, still in date, is accepted", async () => {
  useKey("key one");
  const token = await createSession("admin1");
  assert.equal(await readSession(token), "admin1");
  assert.equal(await readSession(undefined), null);
  assert.equal(await readSession("local-test"), null);
  const [head, , signature] = token.split(".");
  const changed = Buffer.from(JSON.stringify({ sub: "x", exp: 9999999999 })).toString("base64url");
  assert.equal(await readSession(`${head}.${changed}.${signature}`), null);
  assert.equal(await readSession(`${Buffer.from('{"alg":"none"}').toString("base64url")}.${changed}.`), null);
  // The key that used to be in the code
  const old = await new SignJWT({ uid: "x" }).setProtectedHeader({ alg: "HS256" }).setSubject("x").setExpirationTime("7d").sign(new TextEncoder().encode("12"));
  assert.equal(await readSession(old), null);
  useKey("key two");
  assert.equal(await readSession(token), null);
});

test("visitor text is limited, trimmed and always text", () => {
  assert.equal(text("  Asha ", "Name", { max: 10 }), "Asha");
  assert.equal(text(undefined, "Email", { max: 10, required: false }), "");
  assert.throws(() => text("", "Name", { max: 10 }), /required/);
  assert.throws(() => text("x".repeat(11), "Name", { max: 10 }), /too long/);
  assert.throws(() => text({ $ne: 1 }, "Name", { max: 10 }), /must be text/);
  assert.throws(() => text("nope", "Email", { max: 10, pattern: EMAIL }), /Check the email/);
  assert.match("+91 98765 43210", PHONE);
});
