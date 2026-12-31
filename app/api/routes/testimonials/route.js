import { NextResponse } from "next/server";
import TestimonialService from "../../services/testimonialServices";
import { limit } from "../../services/rateLimitServices";
import { errorResponse, isAdmin, readJson, withAdmin } from "../../utils/http";
import { EMAIL, RequestError, text } from "../../utils/validate";
import consoleManager from "../../utils/consoleManager";

// Get all testimonials (GET)
export const GET = withAdmin(async (req) => {
    try {
        // Extract query parameters
        const { searchParams } = new URL(req.url);
        const status = searchParams.get("status");

        let testimonials;

        // Fetch testimonials based on status filter
        if (status === "active") {
            testimonials = await TestimonialService.getActiveTestimonials();
            consoleManager.log("Fetched active testimonials:", testimonials.length);
        } else {
            testimonials = await TestimonialService.getAllTestimonials();
            consoleManager.log("Fetched all testimonials:", testimonials.length);
        }

        return NextResponse.json({
            statusCode: 200,
            message: "Testimonials fetched successfully",
            data: testimonials,
            errorCode: "NO",
            errorMessage: "",
        }, { status: 200 });
    } catch (error) {
        return errorResponse("GET /testimonials", error);
    }
});

// Add a new testimonial (POST). Open to visitors, whose words stay hidden until an admin shows them.
export async function POST(req) {
    try {
        const body = await readJson(req);
        const admin = await isAdmin(req);
        // Most likely an admin whose login ended: say so, rather than quietly save it as hidden.
        if (!admin && body.status === "active") throw new RequestError("Your login has expired. Log in again to continue.", 401, "UNAUTHORIZED");
        const testimonial = {
            name: text(body.name, "Name", { max: 100 }),
            email: text(body.email, "Email", { max: 200, required: !admin, pattern: EMAIL }),
            message: text(body.message, "Message", { max: 2000 }),
            status: body.status === "active" ? "active" : "inactive",
        };
        if (!admin) await limit(req, "testimonial", { max: 5, minutes: 60 });
        const { id } = await TestimonialService.addTestimonial(testimonial);
        return NextResponse.json({
            statusCode: 201,
            message: "Testimonial added successfully",
            data: { id },
            errorCode: "NO",
            errorMessage: "",
        }, { status: 201 });
    } catch (error) {
        return errorResponse("POST /testimonials", error);
    }
}
