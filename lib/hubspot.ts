"use client";

export const isHubSpotTrackingEnabled = (): boolean => {
  if (typeof window === "undefined") return false;
  
  // Allow tracking in production OR when explicitly enabled
  const trackingAllowed = process.env.NODE_ENV === "production" || 
                          process.env.NEXT_PUBLIC_ENABLE_TRACKING === "true";
  if (!trackingAllowed) return false;
  if (!process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID) return false;

  try {
    const consentData = window.localStorage.getItem("wilmo_consent");
    if (!consentData) return true;
    const parsed = JSON.parse(consentData);
    return parsed?.preferences?.marketing ?? true;
  } catch {
    return true;
  }
};

export type IdentifyPayload = {
  email: string;
  [key: string]: unknown;
};

export const identifyHubSpotContact = (payload: IdentifyPayload) => {
  if (!isHubSpotTrackingEnabled() || typeof window === "undefined") return;
  try {
    const storedUtm = localStorage.getItem("hs_utm");
    const utm = storedUtm ? JSON.parse(storedUtm) : {};
    // @ts-expect-error: HubSpot queue is injected by the script at runtime
    window._hsq = window._hsq || [];
    // @ts-expect-error: _hsq is a global array consumed by HubSpot
    window._hsq.push([
      "identify",
      {
        ...utm,
        ...payload,
      },
    ]);
    // @ts-expect-error: _hsq is a global array consumed by HubSpot
    window._hsq.push(["trackPageView"]);
  } catch {
    // no-op
  }
};

export const trackHubSpotEvent = (
  eventName: string,
  properties?: Record<string, unknown>
) => {
  if (!isHubSpotTrackingEnabled() || typeof window === "undefined") return;
  try {
    // @ts-expect-error: HubSpot queue is injected by the script at runtime
    window._hsq = window._hsq || [];
    // @ts-expect-error: _hsq is a global array consumed by HubSpot
    window._hsq.push([
      "trackCustomBehavioralEvent",
      { name: eventName, properties: properties || {} },
    ]);
  } catch {
    // no-op
  }
};

export const getHubSpotCookie = (): string | undefined => {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(/hubspotutk=([^;]+)/);
  return match?.[1];
};
