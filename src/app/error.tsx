"use client";

import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Next.js Error Boundary Caught:", error);
  }, [error]);

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h2>Something went wrong!</h2>
      <p style={{ color: "red" }}>{error.message}</p>
      <button
        onClick={() => reset()}
        style={{ marginTop: 20, padding: "8px 16px" }}
      >
        Try again
      </button>
    </div>
  );
}
