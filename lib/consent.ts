"use client";

export type ConsentCategory = "necessary" | "analytics" | "marketing";

export type ConsentPreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

export type ConsentState = {
  version: number;
  updatedAt: string;
  preferences: ConsentPreferences;
};

const CONSENT_STORAGE_KEY = "wilmo_consent";
const CURRENT_VERSION = 1;

const DEFAULT_CONSENT: ConsentState = {
  version: CURRENT_VERSION,
  updatedAt: new Date(0).toISOString(),
  preferences: {
    necessary: true,
    analytics: true,
    marketing: true,
  },
};

const isBrowser = typeof window !== "undefined";

export const readStoredConsent = (): ConsentState | null => {
  if (!isBrowser) return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentState;
    if (
      typeof parsed === "object" &&
      parsed &&
      typeof parsed.version === "number" &&
      typeof parsed.updatedAt === "string" &&
      parsed.preferences &&
      typeof parsed.preferences.analytics === "boolean" &&
      typeof parsed.preferences.marketing === "boolean"
    ) {
      return parsed;
    }
  } catch {
    // ignore parse errors
  }
  return null;
};

export const getConsent = (): ConsentState => {
  const existing = readStoredConsent();
  if (!existing) return DEFAULT_CONSENT;
  if (existing.version !== CURRENT_VERSION) {
    const merged: ConsentState = {
      version: CURRENT_VERSION,
      updatedAt: existing.updatedAt,
      preferences: {
        necessary: true,
        analytics: Boolean(existing.preferences?.analytics),
        marketing: Boolean(existing.preferences?.marketing),
      },
    };
    return merged;
  }
  return existing;
};

export const storeConsent = (preferences: Partial<ConsentPreferences>) => {
  if (!isBrowser) return;
  try {
    const current = getConsent();
    const next: ConsentState = {
      version: CURRENT_VERSION,
      updatedAt: new Date().toISOString(),
      preferences: {
        ...current.preferences,
        ...preferences,
        necessary: true,
      },
    };
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(
      new StorageEvent("storage", {
        key: CONSENT_STORAGE_KEY,
        newValue: JSON.stringify(next),
      })
    );
  } catch {
    // ignore write errors
  }
};

export const hasConsent = (category: ConsentCategory): boolean => {
  if (category === "necessary") return true;
  const { preferences } = getConsent();
  return Boolean(preferences[category]);
};

export const isConsentSet = (): boolean => {
  if (!isBrowser) return false;
  return window.localStorage.getItem(CONSENT_STORAGE_KEY) !== null;
};

import { useCallback, useEffect, useState } from "react";

export const useConsent = () => {
  const [state, setState] = useState<ConsentState>(() => getConsent());

  useEffect(() => {
    if (!isBrowser) return;
    const handler = (e: StorageEvent) => {
      if (e.key && e.key !== CONSENT_STORAGE_KEY) return;
      setState(getConsent());
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const updateConsent = useCallback((prefs: Partial<ConsentPreferences>) => {
    storeConsent(prefs);
    setState(getConsent());
  }, []);

  const acceptAll = useCallback(() => {
    updateConsent({ analytics: true, marketing: true });
  }, [updateConsent]);

  const rejectAll = useCallback(() => {
    updateConsent({ analytics: false, marketing: false });
  }, [updateConsent]);

  return {
    consent: state,
    hasConsented: isConsentSet(),
    hasAnalytics: state.preferences.analytics,
    hasMarketing: state.preferences.marketing,
    hasConsent,
    updateConsent,
    acceptAll,
    rejectAll,
  };
};
