"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, ArrowLeft } from "lucide-react";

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
    <main className="flex min-h-screen items-center justify-center bg-paper px-5">
      <div className="bento w-full max-w-lg p-7 md:p-9">
        <div className="eyebrow flex items-center gap-2.5">
          <span>500</span>
          <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
          <span>Unexpected error</span>
        </div>
        <h1 className="display-2 mt-5">Something broke on our side.</h1>
        <p className="lede mt-3">
          The page failed to load. Try again — and if it keeps happening, email
          hello@kodeara.in and we&apos;ll look into it.
        </p>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <button type="button" onClick={reset} className="btn btn-primary">
            <RotateCcw size={14} />
            Try again
          </button>
          <Link href="/" className="btn btn-ghost">
            <ArrowLeft size={14} />
            Back home
          </Link>
        </div>
        {error.digest ? (
          <p className="mono-meta mt-7 border-t border-line pt-4">
            Reference · {error.digest}
          </p>
        ) : null}
      </div>
    </main>
  );
}
