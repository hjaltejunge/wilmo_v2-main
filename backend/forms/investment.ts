import { hubspotFormSubmit } from "@/backend/hubspot/client";
import { investmentSchema, type InvestmentInput } from "./schemas";

const HUBSPOT_PORTAL_ID = "146697401";
const HUBSPOT_FORM_GUID = "86624b86-9e0f-40ea-a11e-c45f08f42356";

type SubmitResult =
  | { ok: true; data: unknown }
  | { ok: false; error: string; message: string; status: number };

export async function submitInvestment(input: InvestmentInput): Promise<SubmitResult> {
  const result = investmentSchema.safeParse(input);

  if (!result.success) {
    console.error("[Investment Form] Invalid form data:", result.error.flatten());
    return {
      ok: false,
      error: "INVALID_FORM_DATA",
      message: "Please check the form inputs.",
      status: 400,
    };
  }

  const { email, investment_amount, context } = result.data;

  let website = result.data.website;
  if (!website.match(/^https?:\/\//i)) {
    website = `https://${website}`;
  }

  const investmentValue = investment_amount.toString();

  const fields = [
    { name: "0-1/investment_amount", value: investmentValue },
    { name: "0-1/email", value: email },
    { name: "0-2/website", value: website },
    { name: "0-2/company_type", value: "Investor" },
    { name: "contact_type", value: "investor" },
  ];

  const hsRes = await hubspotFormSubmit({
    portalId: HUBSPOT_PORTAL_ID,
    formGuid: HUBSPOT_FORM_GUID,
    fields,
    context,
  });

  if (!hsRes.ok) {
    console.error("[Investment Form] HubSpot API error:", hsRes.errorText);
    return {
      ok: false,
      error: "HUBSPOT_SUBMISSION_FAILED",
      message: "Failed to submit form. Please try again.",
      status: 400,
    };
  }

  console.log("[Investment Form] HubSpot submission successful");
  return { ok: true, data: hsRes.data };
}
