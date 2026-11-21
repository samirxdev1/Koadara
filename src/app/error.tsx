"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";
import { SITE } from "@/constants/site";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Kodeara error boundary:", error);
  }, [error]);

  return (
    <main className="flex min-h-[80vh] items-center">
      <div className="shell py-20">
        <p className="label">Unexpected error</p>
        <h1 className="h2 mt-4">Something broke on our side.</h1>
        <p className="body mt-4 max-w-[52ch] text-muted">
          The page did not load. Try again, and if it keeps happening email{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="text-ink underline decoration-line-strong underline-offset-4"
          >
            {SITE.email}
          </a>
          .
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={reset} className="btn btn-primary">
            Try again
          </button>
          <Button href="/" variant="secondary">
            Back home
          </Button>
        </div>
        {error.digest ? (
          <p className="body-sm mt-8 border-t border-line pt-4 text-muted">
            Reference: {error.digest}
          </p>
        ) : null}
      </div>
    </main>
  );
}
