import { FieldValue } from "firebase-admin/firestore";
import { db } from "../config/firebase";
import consoleManager from "../utils/consoleManager";
import { hashPassword, verifyPassword } from "../utils/password";

// Checked when the email is unknown, so that the reply takes as long as for a real account.
let decoy;

/** Returns the user's id when the email and password match, otherwise null. */
export async function checkLogin(email, password) {
  const found = await db.collection("users").where("email", "==", email).limit(1).get();
  const user = found.docs[0];
  const { password: plain, passwordHash } = user?.data() ?? {};

  // A plain `password` is an account from before hashing, or a new password typed in the Firebase
  // console. It wins over an older hash and is replaced by a hash below.
  if (typeof plain === "string" && plain) {
    const hash = await hashPassword(plain);
    if (!(await verifyPassword(password, hash))) return null;
    await storeHash(user.ref, hash);
    return user.id;
  }

  decoy ??= hashPassword("no such account");
  const matches = await verifyPassword(password, passwordHash ?? (await decoy));
  return matches && passwordHash ? user.id : null;
}

async function storeHash(ref, hash) {
  // A preview deployment can share the live database. The live site may still run the older code,
  // which needs the plain password, so only production makes this change.
  if (process.env.VERCEL_ENV === "preview") return;
  try {
    await ref.update({ passwordHash: hash, password: FieldValue.delete() });
  } catch (error) {
    consoleManager.error("Could not replace a plain password with its hash:", error); // the login itself is still valid
  }
}
