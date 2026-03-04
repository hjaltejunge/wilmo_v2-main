import { NextResponse } from "next/server";
import { meetingBookingInputSchema } from "@/backend/meetings/schemas";
import { hubspotMeetingsFetch } from "@/backend/hubspot/client";

export const POST = async (
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) => {
  try {
    const { slug } = await params;
    const body = await req.json();
    
    const parsed = meetingBookingInputSchema.safeParse({
      ...body,
      slug,
    });
    
    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: "INVALID_BODY",
          message: parsed.error.issues.map((e) => e.message).join(", "),
        },
        { status: 400 }
      );
    }

    const {
      slug: meetingSlug,
      firstName,
      lastName,
      email,
      startTime,
      duration,
      timezone,
      locale,
      company,
    } = parsed.data;
    
    const formFields: { name: string; value: string }[] = [];
    if (company) {
      formFields.push({ name: "company", value: company });
    }
    
    const hsBody: Record<string, unknown> = {
      slug: meetingSlug,
      firstName,
      lastName,
      email,
      startTime,
      duration,
      timezone,
      formFields,
    };
    if (locale) hsBody.locale = locale;

    const res = await hubspotMeetingsFetch<unknown>({
      path: "/book",
      method: "POST",
      body: hsBody,
    });
    
    if (!res.ok || !res.data) {
      console.error("[HubSpot] Booking failed:", res.errorText);
      return NextResponse.json(
        {
          data: null,
          error: "HUBSPOT_BOOKING_FAILED",
          message: res.errorText || "Failed to book meeting",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      data: res.data,
      error: null,
      message: "Meeting booked successfully",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json(
      {
        data: null,
        error: "INTERNAL_SERVER_ERROR",
        message,
      },
      { status: 500 }
    );
  }
};
