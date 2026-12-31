import { NextResponse } from "next/server";
import TestimonialService from "../../../services/testimonialServices";
import { errorResponse, readJson, withAdmin } from "../../../utils/http";
import consoleManager from "../../../utils/consoleManager";

// Get a single testimonial by ID (GET)
export const GET = withAdmin(async (req, { params }) => {
    try {
        const { id } = await params;
        const testimonial = await TestimonialService.getTestimonialById(id);

        if (!testimonial) {
            return NextResponse.json({
                statusCode: 404,
                errorCode: "NOT_FOUND",
                errorMessage: "Testimonial not found",
            }, { status: 404 });
        }

        consoleManager.log("Fetched testimonial:", id);
        return NextResponse.json({
            statusCode: 200,
            message: "Testimonial fetched successfully",
            data: testimonial,
            errorCode: "NO",
            errorMessage: "",
        }, { status: 200 });
    } catch (error) {
        return errorResponse("GET /testimonials/[id]", error);
    }
});

// Update a testimonial by ID (PUT)
export const PUT = withAdmin(async (req, { params }) => {
    try {
        const { id } = await params; // No need for `await params`

        if (!id) {
            return NextResponse.json({
                statusCode: 400,
                errorCode: "BAD_REQUEST",
                errorMessage: "Testimonial ID is required",
            }, { status: 400 });
        }

        const { title, status, email, message } = await readJson(req);

        let updateData = {};

        if (title) updateData.title = title;
        if (status) updateData.status = status;
        if (email) updateData.email = email;
        if (message) updateData.message = message;

        if (Object.keys(updateData).length === 0) {
            return NextResponse.json({
                statusCode: 400,
                errorCode: "BAD_REQUEST",
                errorMessage: "No update fields provided",
            }, { status: 400 });
        }

        const existingTestimonial = await TestimonialService.getTestimonialById(id);
        if (!existingTestimonial) {
            return NextResponse.json({
                statusCode: 404,
                errorCode: "NOT_FOUND",
                errorMessage: "Testimonial not found",
            }, { status: 404 });
        }

        const updatedTestimonial = await TestimonialService.updateTestimonial(id, updateData);
        consoleManager.log("Testimonial updated successfully:", id);

        return NextResponse.json({
            statusCode: 200,
            message: "Testimonial updated successfully",
            data: updatedTestimonial,
            errorCode: "NO",
            errorMessage: "",
        }, { status: 200 });
    } catch (error) {
        return errorResponse("PUT /testimonials/[id]", error);
    }
});

// Delete a testimonial by ID (DELETE)
export const DELETE = withAdmin(async (req, { params }) => {
    try {
        const { id } = await params;
        if (!id) throw new Error("Testimonial ID is required");

        const existingTestimonial = await TestimonialService.getTestimonialById(id);
        if (!existingTestimonial) {
            return NextResponse.json({
                statusCode: 404,
                errorCode: "NOT_FOUND",
                errorMessage: "Testimonial not found",
            }, { status: 404 });
        }

        await TestimonialService.deleteTestimonial(id);
        consoleManager.log("Testimonial deleted successfully:", id);

        return NextResponse.json({
            statusCode: 200,
            message: "Testimonial deleted successfully",
            errorCode: "NO",
            errorMessage: "",
        }, { status: 200 });
    } catch (error) {
        return errorResponse("DELETE /testimonials/[id]", error);
    }
});
