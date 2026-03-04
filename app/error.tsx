"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RefreshCw, Home, AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-background flex items-center justify-center">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          {/* Error Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-sm bg-destructive/10 mb-8">
            <AlertTriangle className="w-8 h-8 text-destructive" />
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground">
            Something Went Wrong
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            We encountered an unexpected error. Our team has been notified and
            is working to fix the issue.
          </p>

          {/* Error Digest (for debugging) */}
          {error.digest && (
            <p className="mt-4 text-xs text-muted-foreground font-mono">
              Error ID: {error.digest}
            </p>
          )}

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button onClick={reset} size="lg" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Try Again
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link href="/">
                <Home className="w-4 h-4" />
                Back to Home
              </Link>
            </Button>
          </div>

          {/* Help Section */}
          <div className="mt-16 p-6 bg-card border border-border rounded-sm text-left">
            <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Need Help?
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              If this problem persists, please contact our support team.
            </p>
            <a
              href="mailto:hello@wilmo.ai"
              className="text-sm text-primary hover:underline"
            >
              hello@wilmo.ai
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
{
  /** */
}
