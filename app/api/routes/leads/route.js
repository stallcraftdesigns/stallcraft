import { NextResponse } from "next/server";
import LeadService from "../../services/leadServices";
import { limit } from "../../services/rateLimitServices";
import { errorResponse, readJson, withAdmin } from "../../utils/http";
import { EMAIL, PHONE, text } from "../../utils/validate";
import consoleManager from "../../utils/consoleManager";

// Get all leads (GET)
export const GET = withAdmin(async () => {
    try {
        const leads = await LeadService.getAllLeads();
        consoleManager.log("Fetched all leads:", leads.length);
        return NextResponse.json({
            statusCode: 200,
            message: "Leads fetched successfully",
            data: leads,
            errorCode: "NO",
            errorMessage: "",
        }, { status: 200 });
    } catch (error) {
        return errorResponse("GET /leads", error);
    }
});

// Add a new lead (POST). Open to visitors: this is the website's contact form.
export async function POST(req) {
    try {
        const body = await readJson(req);
        const lead = {
            name: text(body.name, "Name", { max: 100 }),
            email: text(body.email, "Email", { max: 200, pattern: EMAIL }),
            phoneNo: text(body.phoneNo, "Phone number", { max: 20, pattern: PHONE }),
            message: text(body.message, "Message", { max: 4000 }),
            status: "new",
        };
        await limit(req, "lead", { max: 10, minutes: 60 });
        const { id } = await LeadService.addLead(lead);
        return NextResponse.json({
            statusCode: 201,
            message: "Lead added successfully",
            data: { id },
            errorCode: "NO",
            errorMessage: "",
        }, { status: 201 });
    } catch (error) {
        return errorResponse("POST /leads", error);
    }
}
