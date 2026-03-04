const HUBSPOT_FORMS_BASE = "https://api.hsforms.com/submissions/v3/integration/submit";

/** EU: api-eu1.hubapi.com for meetings-eu1.hubspot.com. US: api.hubapi.com */
const HUBSPOT_MEETINGS_BASE =
  process.env.HUBSPOT_MEETINGS_API_BASE ||
  "https://api-eu1.hubapi.com/scheduler/v3/meetings/meeting-links";

export const getHubSpotPrivateToken = (): string | null => {
  const token = process.env.HUBSPOT_PRIVATE_APP_TOKEN || null;
  return token && token.trim().length > 0 ? token : null;
};

export type HubSpotFormField = {
  name: string;
  value: string;
};

export type HubSpotFormContext = {
  hutk?: string;
  pageUri?: string;
  pageName?: string;
};

type HubSpotFormSubmitArgs = {
  portalId: string;
  formGuid: string;
  fields: HubSpotFormField[];
  context?: HubSpotFormContext;
};

type HubSpotFormResult = {
  ok: boolean;
  status: number;
  data?: unknown;
  errorText?: string;
};

export const hubspotFormSubmit = async ({
  portalId,
  formGuid,
  fields,
  context,
}: HubSpotFormSubmitArgs): Promise<HubSpotFormResult> => {
  const payload = {
    fields,
    context: {
      hutk: context?.hutk,
      pageUri: context?.pageUri || "https://wilmo.ai",
      pageName: context?.pageName || "Wilmo Website",
    },
  };

  try {
    const res = await fetch(`${HUBSPOT_FORMS_BASE}/${portalId}/${formGuid}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorText = await res.text();
      return { ok: false, status: res.status, errorText };
    }

    const data = await res.json();
    return { ok: true, status: res.status, data };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return { ok: false, status: 500, errorText: message };
  }
};

type HubSpotMeetingsFetchArgs = {
  path: string;
  method?: "GET" | "POST";
  body?: unknown;
};

type HubSpotMeetingsResult<T> = {
  ok: boolean;
  status: number;
  data?: T;
  errorText?: string;
};

export const hubspotMeetingsFetch = async <T>({
  path,
  method = "GET",
  body,
}: HubSpotMeetingsFetchArgs): Promise<HubSpotMeetingsResult<T>> => {
  const token = getHubSpotPrivateToken();
  if (!token) {
    return {
      ok: false,
      status: 500,
      errorText: "Missing HUBSPOT_PRIVATE_APP_TOKEN",
    };
  }

  try {
    const res = await fetch(`${HUBSPOT_MEETINGS_BASE}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });

    if (!res.ok) {
      const errorText = await res.text();
      return { ok: false, status: res.status, errorText };
    }

    const data = (await res.json()) as T;
    return { ok: true, status: res.status, data };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return { ok: false, status: 500, errorText: message };
  }
};

