import { z } from "zod";

export const meetingSlugSchema = z.object({
  slug: z.string().min(1, "Meeting slug is required"),
});

export const meetingAvailabilityQuerySchema = z.object({
  slug: z.string().min(1, "Meeting slug is required"),
  timezone: z.string().min(1, "Timezone is required"),
});

export const meetingBookingInputSchema = z.object({
  slug: z.string().min(1, "Meeting slug is required"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  startTime: z
    .string()
    .refine(
      (val) => !Number.isNaN(Date.parse(val)),
      "startTime must be an ISO datetime string"
    ),
  duration: z.number().int().positive(),
  timezone: z.string().min(1, "Timezone is required"),
  locale: z.string().optional(),
  company: z.string().optional(),
  ticketVolume: z.string().optional(),
});

export type MeetingBookingInput = z.infer<typeof meetingBookingInputSchema>;

export const availableSlotSchema = z.object({
  start: z.string(),
  duration: z.number().int().positive(),
});

export const meetingAvailabilityResponseSchema = z.object({
  slug: z.string(),
  durations: z.array(z.number().int().positive()).nonempty(),
  likelyAvailableUserIds: z.array(z.string()).optional(),
  slots: z.array(availableSlotSchema),
  _raw: z.object({}).passthrough().optional(),
});

export type MeetingAvailabilityResponse = z.infer<
  typeof meetingAvailabilityResponseSchema
>;

export type MeetingAvailabilityQuery = z.infer<
  typeof meetingAvailabilityQuerySchema
>;

export const hubSpotAvailabilityWindowSchema = z.object({
  startMillisUtc: z.number(),
  endMillisUtc: z.number(),
});

export const hubSpotAvailabilityByDurationItemSchema = z.object({
  meetingDurationMillis: z.number(),
  availabilities: z.array(hubSpotAvailabilityWindowSchema),
});

export const hubSpotLinkAvailabilitySchema = z.object({
  linkAvailabilityByDuration: z.record(
    z.string(),
    hubSpotAvailabilityByDurationItemSchema
  ),
  hasMore: z.boolean().optional(),
});

export const hubSpotBookInfoSchema = z
  .object({
    linkId: z.string(),
    isOffline: z.boolean().optional(),
    customParams: z
      .object({
        durations: z.array(z.number()).optional(),
      })
      .passthrough()
      .optional(),
    linkAvailability: hubSpotLinkAvailabilitySchema,
  })
  .passthrough();

export type HubSpotBookInfo = z.infer<typeof hubSpotBookInfoSchema>;
