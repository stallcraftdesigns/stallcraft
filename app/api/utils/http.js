import { NextResponse } from "next/server";
import { SESSION_COOKIE, readSession } from "@/lib/session";
import consoleManager from "./consoleManager";
import { RequestError } from "./validate";

/** Turns an error into a response. Unexpected ones are logged and never described to the caller. */
export function errorResponse(where, error) {
  if (error?.status) {
    return NextResponse.json(
      { statusCode: error.status, errorCode: error.errorCode, errorMessage: error.message },
      { status: error.status, headers: error.headers },
    );
  }
  consoleManager.error(`Error in ${where}:`, error);
  return NextResponse.json(
    { statusCode: 500, errorCode: "INTERNAL_ERROR", errorMessage: "Something went wrong on the server. Try again in a moment." },
    { status: 500 },
  );
}

export async function isAdmin(req) {
  return Boolean(await readSession(req.cookies.get(SESSION_COOKIE)?.value));
}

/** Wraps a route handler so that it only runs for a logged-in admin. */
export const withAdmin = (handler) => async (req, context) => {
  try {
    if (!(await isAdmin(req))) throw new RequestError("Your login has expired. Log in again to continue.", 401, "UNAUTHORIZED");
  } catch (error) {
    return errorResponse("admin check", error);
  }
  return handler(req, context);
};

/** Reads a JSON object from the request, or refuses it. */
export async function readJson(req) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new RequestError("The request could not be read.");
  return body;
}
