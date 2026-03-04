"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  useConsent,
  isConsentSet,
  type ConsentPreferences,
} from "@/lib/consent";

type ViewMode = "banner" | "preferences";

export const CookieBanner = () => {
  const { consent, acceptAll, updateConsent } = useConsent();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [view, setView] = useState<ViewMode>("banner");

  const [localPrefs, setLocalPrefs] = useState<ConsentPreferences>(
    consent.preferences
  );

  useEffect(() => {
    if (!isConsentSet()) setIsOpen(true);
  }, []);

  useEffect(() => {
    setLocalPrefs(consent.preferences);
  }, [consent]);

  useEffect(() => {
    const openHandler = () => {
      setView("preferences");
      setIsOpen(true);
    };
    window.addEventListener("wilmo:openCookiePreferences", openHandler);
    return () =>
      window.removeEventListener("wilmo:openCookiePreferences", openHandler);
  }, []);

  const onAcceptAll = () => {
    acceptAll();
    setIsOpen(false);
  };

  const onSave = () => {
    updateConsent({
      analytics: localPrefs.analytics,
      marketing: localPrefs.marketing,
    });
    setIsOpen(false);
  };

  const Content = useMemo(() => {
    if (view === "preferences") {
      return (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Cookie preferences</h2>
            <p className="text-sm text-muted-foreground">
              Choose which categories you want to allow. We always use necessary
              cookies to keep the site working.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Checkbox id="necessary" checked disabled className="mt-1" />
              <div className="flex-1">
                <Label htmlFor="necessary">Necessary</Label>
                <p className="text-sm text-muted-foreground">
                  Required for basic site functionality. Always on.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Checkbox
                id="analytics"
                className="mt-1"
                checked={localPrefs.analytics}
                onCheckedChange={(checked) =>
                  setLocalPrefs((p) => ({ ...p, analytics: Boolean(checked) }))
                }
              />
              <div className="flex-1">
                <Label htmlFor="analytics">Analytics</Label>
                <p className="text-sm text-muted-foreground">
                  Helps us understand site usage and improve performance.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Checkbox
                id="marketing"
                className="mt-1"
                checked={localPrefs.marketing}
                onCheckedChange={(checked) =>
                  setLocalPrefs((p) => ({ ...p, marketing: Boolean(checked) }))
                }
              />
              <div className="flex-1">
                <Label htmlFor="marketing">Marketing</Label>
                <p className="text-sm text-muted-foreground">
                  Used for advertising and conversion tracking
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
            <Button onClick={onSave}>Save preferences</Button>
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-medium">We use cookies</p>
          <p className="text-sm text-muted-foreground max-w-2xl">
            We use cookies to provide basic site functionality, understand
            usage, and measure marketing. Choose &quot;Accept all&quot; or &quot;Let me
            choose&quot;.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 sm:items-center">
          <Button variant="outline" onClick={() => setView("preferences")}>
            Let me choose
          </Button>
          <Button onClick={onAcceptAll}>Accept all</Button>
        </div>
      </div>
    );
  }, [localPrefs.analytics, localPrefs.marketing, onAcceptAll, onSave, view]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4 sm:p-6">
      <div className="max-w-3xl mx-auto">
        <div className="rounded-2xl border border-border bg-background p-4 sm:p-6 shadow-md">
          {Content}
        </div>
      </div>
    </div>
  );
};

export const CookiePreferencesTrigger = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <Button
      variant="link"
      className={className}
      onClick={() =>
        window.dispatchEvent(new Event("wilmo:openCookiePreferences"))
      }
    >
      {children ?? "Cookie Preferences"}
    </Button>
  );
};
