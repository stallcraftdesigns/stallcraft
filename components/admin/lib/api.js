const GENERIC = "Something went wrong on the server. Try again in a moment.";

/**
 * Calls one of the site's API routes and returns `data` from its envelope.
 * Throws an Error whose message can be shown to the user as it is.
 */
export async function api(path, { method = "GET", json, form } = {}) {
  let response;
  try {
    response = await fetch(`/api/routes/${path}`, {
      method,
      cache: "no-store",
      headers: json ? { "Content-Type": "application/json" } : undefined,
      body: json ? JSON.stringify(json) : form,
    });
  } catch {
    throw new Error("Can't reach the server. Check your connection and try again.");
  }

  // Never redirect from here: a background refresh would throw away a half-filled form.
  if (response.status === 401 && path !== "auth") {
    throw new Error("Your login has expired. Open the admin in a new tab, log in, then try again here.");
  }

  const body = await response.json().catch(() => null);
  if (!response.ok || !body) throw new Error(body?.errorMessage || GENERIC);
  return body.data;
}
