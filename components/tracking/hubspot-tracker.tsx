"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useConsent } from "@/lib/consent";

const isTrackingEnabled = () => {
  // Allow tracking in production OR when explicitly enabled via env var
  return (process.env.NODE_ENV === "production" || 
          process.env.NEXT_PUBLIC_ENABLE_TRACKING === "true") &&
         !!process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;
};

const pushToHubSpotQueue = (args: unknown[]) => {
  if (typeof window === "undefined") return;
  // @ts-expect-error: HubSpot queue is injected by the script tag at runtime
  window._hsq = window._hsq || [];
  // @ts-expect-error: _hsq is a global array consumed by HubSpot
  window._hsq.push(args);
};

const storeUtmParamsFromSearch = (searchParams: URLSearchParams) => {
  const utmKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ];
  const captured: Record<string, string> = {};
  for (const key of utmKeys) {
    const value = searchParams.get(key);
    if (value) captured[key] = value;
  }
  if (Object.keys(captured).length) {
    try {
      localStorage.setItem("hs_utm", JSON.stringify(captured));
    } catch {
      // ignore storage errors
    }
  }
};

const HubSpotTracker = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedPathRef = useRef<string | null>(null);
  const { hasMarketing } = useConsent();

  useEffect(() => {
    const canTrack = isTrackingEnabled() && hasMarketing;
    if (!canTrack) return;
    const searchString = searchParams?.toString() || "";
    const fullPath = searchString ? `${pathname}?${searchString}` : pathname;

    if (searchParams) storeUtmParamsFromSearch(searchParams);

    if (lastTrackedPathRef.current === fullPath) return;
    lastTrackedPathRef.current = fullPath;

    pushToHubSpotQueue(["setPath", fullPath]);
    pushToHubSpotQueue(["trackPageView"]);
  }, [pathname, searchParams, hasMarketing]);

  return null;
};

export default HubSpotTracker;
