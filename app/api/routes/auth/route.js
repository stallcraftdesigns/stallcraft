import { NextResponse } from "next/server";
import { createSession, sessionCookie } from "@/lib/session";
import { checkLogin } from "../../services/authServices";
import { clearLimit, limit } from "../../services/rateLimitServices";
import { errorResponse, readJson } from "../../utils/http";
import { RequestError, text } from "../../utils/validate";

const done = (message) => NextResponse.json({ statusCode: 200, message, data: null, errorCode: "NO", errorMessage: "" });

// Log in (POST)
export async function POST(req) {
    try {
        const body = await readJson(req);
        const email = text(body.email, "Email", { max: 200 });
        if (typeof body.password !== "string" || !body.password || body.password.length > 1000) {
            throw new RequestError("Password is required.");
        }

        await limit(req, "login", { max: 10, minutes: 15 });
        const uid = await checkLogin(email, body.password);
        if (!uid) throw new RequestError("Wrong email or password.", 401, "AUTH_FAILED");
        await clearLimit(req, "login");

        const response = done("Logged in");
        response.cookies.set(sessionCookie(await createSession(uid)));
        response.cookies.delete("isAuth"); // left over from the previous login system
        return response;
    } catch (error) {
        return errorResponse("POST /auth", error);
    }
}

// Log out (DELETE)
export async function DELETE() {
    const response = done("Logged out");
    response.cookies.set(sessionCookie(""));
    response.cookies.delete("isAuth");
    return response;
}
