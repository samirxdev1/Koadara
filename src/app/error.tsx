"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Rotate } from "@/components/icons";
import { site } from "@/config/site";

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
    <section className="flex min-h-[78vh] items-center pt-[68px] md:pt-[76px]">
      <div className="shell py-16">
        <div className="card max-w-xl p-7 md:p-10">
          <div className="flex items-center gap-2.5">
            <span className="label text-text">500</span>
            <span aria-hidden="true" className="opacity-40">
              /
            </span>
            <span className="label">Unexpected error</span>
          </div>
          <h1 className="display-2 mt-5">Something broke on our side.</h1>
          <p className="lede mt-4">
            The page failed to load. Try again — and if it keeps happening, email{" "}
            <a href={`mailto:${site.email}`} className="link-line text-text">
              {site.email}
            </a>{" "}
            and we will look into it.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={reset} className="btn btn-primary">
              <Rotate size={15} />
              Try again
            </button>
            <Link href="/" className="btn btn-ghost">
              <ArrowLeft size={15} />
              Back home
            </Link>
          </div>
          {error.digest ? (
            <p className="mono mt-8 border-t border-border pt-4">
              Reference · {error.digest}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
