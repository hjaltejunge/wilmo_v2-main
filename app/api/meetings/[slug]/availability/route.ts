import { NextResponse } from "next/server";
import { hubspotMeetingsFetch } from "@/backend/hubspot/client";
import {
  meetingAvailabilityQuerySchema,
  meetingAvailabilityResponseSchema,
  hubSpotBookInfoSchema,
  hubSpotLinkAvailabilitySchema,
} from "@/backend/meetings/schemas";

export const GET = async (
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) => {
  try {
    const { slug } = await params;
    
    if (!slug) {
      return NextResponse.json(
        {
          data: null,
          error: "INVALID_SLUG",
          message: "Meeting slug is required",
        },
        { status: 400 }
      );
    }
    
    const { searchParams } = new URL(req.url);
    const timezone = searchParams.get("timezone") || "";

    const parsed = meetingAvailabilityQuerySchema.safeParse({ slug, timezone });
    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          error: "INVALID_QUERY",
          message: parsed.error.issues.map((e) => e.message).join(", "),
        },
        { status: 400 }
      );
    }

    const bookInfoRes = await hubspotMeetingsFetch<unknown>({
      path: `/book/${encodeURIComponent(slug)}?timezone=${encodeURIComponent(
        timezone
      )}`,
    });

    if (!bookInfoRes.ok || !bookInfoRes.data) {
      return NextResponse.json(
        {
          data: null,
          error: "HUBSPOT_ERROR",
          message: bookInfoRes.errorText || "Failed to fetch meeting info",
        },
        { status: 400 }
      );
    }

    const parsedBook = hubSpotBookInfoSchema.safeParse(bookInfoRes.data);
    if (!parsedBook.success) {
      return NextResponse.json(
        {
          data: null,
          error: "HUBSPOT_SHAPE_CHANGED",
          message: "Unexpected HubSpot book info response shape",
        },
        { status: 502 }
      );
    }

    const bookInfo = parsedBook.data;

    const durationsMs: number[] = (() => {
      if (
        bookInfo.customParams?.durations &&
        Array.isArray(bookInfo.customParams.durations) &&
        bookInfo.customParams.durations.length > 0
      ) {
        return bookInfo.customParams.durations;
      }

      const linkAvailabilityByDuration =
        bookInfo.linkAvailability?.linkAvailabilityByDuration;
      if (
        linkAvailabilityByDuration &&
        typeof linkAvailabilityByDuration === "object"
      ) {
        return Object.keys(linkAvailabilityByDuration).map((d) => Number(d));
      }

      return [];
    })();
    
    const durations =
      durationsMs.length > 0
        ? durationsMs.map((ms) => Math.round(ms / 60000))
        : [];

    let linkAvailabilityByDuration = bookInfo.linkAvailability
      ?.linkAvailabilityByDuration as Record<string, { availabilities?: Array<{ startMillisUtc?: number }> }>;
    let availabilityRaw: unknown = bookInfo.linkAvailability;

    /** Fetch availability-page for a given month (0 = current, 1 = next, etc.) */
    const fetchAvailabilityPage = async (monthOffset: number) => {
      const res = await hubspotMeetingsFetch<{
        linkAvailability?: { hasMore?: boolean; linkAvailabilityByDuration?: unknown };
      }>({
        path: `/book/availability-page/${encodeURIComponent(slug)}?timezone=${encodeURIComponent(timezone)}&monthOffset=${monthOffset}`,
      });
      return res.ok && res.data?.linkAvailability ? res.data.linkAvailability : null;
    };

    const mergeAvailability = (
      target: Record<string, { availabilities?: Array<{ startMillisUtc?: number }> }>,
      source: Record<string, { availabilities?: Array<{ startMillisUtc?: number }> }>
    ) => {
      for (const [dur, info] of Object.entries(source)) {
        if (!info?.availabilities?.length) continue;
        const existing = target[dur]?.availabilities ?? [];
        target[dur] = {
          ...info,
          availabilities: [...existing, ...info.availabilities],
        };
      }
    };

    const addAvailabilityFromPage = async (
      target: Record<string, { availabilities?: Array<{ startMillisUtc?: number }> }>,
      monthOffset: number
    ): Promise<boolean> => {
      const linkAvailability = await fetchAvailabilityPage(monthOffset);
      if (!linkAvailability) return false;
      const parsed = hubSpotLinkAvailabilitySchema.safeParse(linkAvailability);
      if (!parsed.success || !parsed.data.linkAvailabilityByDuration) return false;
      mergeAvailability(
        target,
        parsed.data.linkAvailabilityByDuration as Record<
          string,
          { availabilities?: Array<{ startMillisUtc?: number }> }
        >
      );
      return linkAvailability.hasMore === true;
    };

    if (
      !linkAvailabilityByDuration ||
      typeof linkAvailabilityByDuration !== "object" ||
      !Object.keys(linkAvailabilityByDuration).length
    ) {
      const linkAvailability = await fetchAvailabilityPage(0);
      if (!linkAvailability) {
        return NextResponse.json(
          {
            data: null,
            error: "HUBSPOT_ERROR",
            message: "Failed to fetch meeting availability",
          },
          { status: 400 }
        );
      }

      const parsedAvail =
        hubSpotLinkAvailabilitySchema.safeParse(linkAvailability);
      if (!parsedAvail.success) {
        return NextResponse.json(
          {
            data: null,
            error: "HUBSPOT_SHAPE_CHANGED",
            message: "Unexpected HubSpot availability response shape",
          },
          { status: 502 }
        );
      }

      const availabilityData = parsedAvail.data;
      linkAvailabilityByDuration = {
        ...(availabilityData.linkAvailabilityByDuration as Record<
          string,
          { availabilities?: Array<{ startMillisUtc?: number }> }
        >),
      };
      availabilityRaw = availabilityData;

      // Always fetch next month for 2+ weeks of availability (API may limit ~1 week per month)
      await addAvailabilityFromPage(linkAvailabilityByDuration, 1);
      // If hasMore was true, fetch one more month
      if (linkAvailability?.hasMore) {
        await addAvailabilityFromPage(linkAvailabilityByDuration, 2);
      }
    } else {
      // Book info had availability; extend with next months for 2-week window
      const slotCount = Object.values(linkAvailabilityByDuration).reduce(
        (sum, info) => sum + (info?.availabilities?.length ?? 0),
        0
      );
      if (slotCount === 0) {
        // Empty slots (e.g. weekend) – fetch current month first
        await addAvailabilityFromPage(linkAvailabilityByDuration, 0);
      }
      // Merge next months to reach 2-week window (HubSpot may return ~1 week per response)
      await addAvailabilityFromPage(linkAvailabilityByDuration, 1);
      await addAvailabilityFromPage(linkAvailabilityByDuration, 2);
    }

    const slots: Array<{ start: string; duration: number }> = [];

    if (
      !linkAvailabilityByDuration ||
      typeof linkAvailabilityByDuration !== "object"
    ) {
      return NextResponse.json(
        {
          data: null,
          error: "INVALID_AVAILABILITY_DATA",
          message: "Invalid availability data structure",
        },
        { status: 500 }
      );
    }

    for (const [durationKey, info] of Object.entries(
      linkAvailabilityByDuration
    )) {
      const durationMinutes = Math.round(Number(durationKey) / 60000);

      if (!info || typeof info !== "object") continue;

      const times = Array.isArray(info.availabilities)
        ? info.availabilities
        : [];

      for (const t of times) {
        const startMs = t?.startMillisUtc;
        if (typeof startMs === "number" && startMs > 0) {
          try {
            slots.push({
              start: new Date(startMs).toISOString(),
              duration: durationMinutes,
            });
          } catch {
            continue;
          }
        }
      }
    }
    
    // Deduplicate slots by start time (keep first occurrence - shortest duration)
    const seenStartTimes = new Set<string>();
    const uniqueSlots = slots.filter(slot => {
      if (seenStartTimes.has(slot.start)) {
        return false;
      }
      seenStartTimes.add(slot.start);
      return true;
    });

    const response = {
      slug,
      durations,
      likelyAvailableUserIds: undefined,
      slots: uniqueSlots,
      _raw: { book: bookInfo, availability: availabilityRaw },
    };

    const validated = meetingAvailabilityResponseSchema.safeParse(response);
    if (!validated.success) {
      return NextResponse.json(
        {
          data: null,
          error: "INTERNAL_VALIDATION_ERROR",
          message: "Failed to normalize availability response",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(validated.data);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    console.error("Error in availability route:", err);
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
