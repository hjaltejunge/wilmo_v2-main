import { NextResponse } from "next/server";
import { z } from "zod";
import {
  hubspotFormSubmit,
  type HubSpotFormField,
} from "@/backend/hubspot/client";

const HUBSPOT_PORTAL_ID = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;
const HUBSPOT_FORM_GUID = process.env.NEXT_PUBLIC_HUBSPOT_FORM_GUID;

const leadFormSchema = z.object({
  email: z.string().email("Invalid email address"),
  website: z.string().min(1, "Website is required"),
  tickets_per_month: z.number().int().positive("Tickets must be a positive number"),
  source: z.string().optional(),
  context: z
    .object({
      hutk: z.string().optional(),
      pageUri: z.string().optional(),
      pageName: z.string().optional(),
    })
    .optional(),
});

export const POST = async (req: Request) => {
  try {
    const body = await req.json();

    const result = leadFormSchema.safeParse(body);

    if (!result.success) {
      console.error("[Lead Form] Invalid form data:", result.error.flatten());
      return NextResponse.json(
        {
          data: null,
          error: "INVALID_FORM_DATA",
          message: "Please check the form inputs.",
        },
        { status: 400 }
      );
    }

    if (!HUBSPOT_PORTAL_ID || !HUBSPOT_FORM_GUID) {
      console.error("[Lead Form] Missing HubSpot credentials");
      return NextResponse.json(
        {
          data: null,
          error: "HUBSPOT_NOT_CONFIGURED",
          message: "HubSpot integration not configured.",
        },
        { status: 500 }
      );
    }

    const { email, tickets_per_month, source, context } = result.data;

    // Normalize website URL
    let website = result.data.website;
    if (!website.match(/^https?:\/\//i)) {
      website = `https://${website}`;
    }

    const ticketsValue = tickets_per_month.toString();
    const sourceValue = source || "Website - Lead Form";

    const fields: HubSpotFormField[] = [
      { name: "email", value: email },
      { name: "website", value: website },
      { name: "tickets_per_month", value: ticketsValue },
      { name: "0-2/tickets_per_month", value: ticketsValue },
      { name: "source__cloned_", value: sourceValue },
      { name: "0-2/source__cloned_", value: sourceValue },
    ];

    console.log("[Lead Form] Submitting to HubSpot:", { email, website });

    const hsRes = await hubspotFormSubmit({
      portalId: HUBSPOT_PORTAL_ID,
      formGuid: HUBSPOT_FORM_GUID,
      fields,
      context,
    });

    if (!hsRes.ok) {
      console.error("[Lead Form] HubSpot API error:", hsRes.errorText);
      return NextResponse.json(
        {
          data: null,
          error: "HUBSPOT_SUBMISSION_FAILED",
          message: "Failed to submit form. Please try again.",
        },
        { status: 400 }
      );
    }

    console.log("[Lead Form] HubSpot submission successful");

    return NextResponse.json({
      data: hsRes.data,
      error: null,
      message: "Lead submitted successfully.",
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Internal server error";
    console.error("[Lead Form] Error:", err);
    return NextResponse.json(
      {
        data: null,
        error: "INTERNAL_SERVER_ERROR",
        message: errorMessage,
      },
      { status: 500 }
    );
  }
};
