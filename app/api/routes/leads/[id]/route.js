import { NextResponse } from "next/server";
import LeadService from "../../../services/leadServices";
import { errorResponse, readJson, withAdmin } from "../../../utils/http";
import { RequestError } from "../../../utils/validate";
import consoleManager from "../../../utils/consoleManager";

// Get lead by ID (GET)
export const GET = withAdmin(async (req, {params}) => {
    try {
        const { id } = await params; // Correctly extract params
        const lead = await LeadService.getLeadById(id);

        if (!lead) {
            return NextResponse.json({
                statusCode: 404,
                errorCode: "NOT_FOUND",
                errorMessage: "Lead not found",
            }, { status: 404 });
        }

        consoleManager.log("Lead fetched:", id);
        return NextResponse.json({
            statusCode: 200,
            message: "Lead fetched successfully",
            data: lead,
            errorCode: "NO",
            errorMessage: "",
        }, { status: 200 });

    } catch (error) {
        return errorResponse("GET /leads/[id]", error);
    }
});

// Update lead (PUT)
export const PUT = withAdmin(async (req, {params}) => {
    try {
        const { id } = await params; // Extract params properly
        const { status } = await readJson(req);
        if (!["new", "contacted"].includes(status)) throw new RequestError("Status must be new or contacted.");
        const updatedLead = await LeadService.updateLead(id, { status });

        if (!updatedLead) {
            return NextResponse.json({
                statusCode: 404,
                errorCode: "NOT_FOUND",
                errorMessage: "Lead not found",
            }, { status: 404 });
        }

        consoleManager.log("Lead updated:", id);
        return NextResponse.json({
            statusCode: 200,
            message: "Lead updated successfully",
            data: updatedLead,
            errorCode: "NO",
            errorMessage: "",
        }, { status: 200 });

    } catch (error) {
        return errorResponse("PUT /leads/[id]", error);
    }
});

// Delete lead (DELETE)
export const DELETE = withAdmin(async (req, {params}) => {
    try {
        const { id } = await params; // Extract params properly
        const isDeleted = await LeadService.deleteLead(id);

        if (!isDeleted.success) { // Ensure proper deletion check
            return NextResponse.json({
                statusCode: 404,
                errorCode: "NOT_FOUND",
                errorMessage: "Lead not found",
            }, { status: 404 });
        }

        consoleManager.log("Lead deleted:", id);
        return NextResponse.json({
            statusCode: 200,
            message: "Lead deleted successfully",
            data: null,
            errorCode: "NO",
            errorMessage: "",
        }, { status: 200 });

    } catch (error) {
        return errorResponse("DELETE /leads/[id]", error);
    }
});
