import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Left-aligned section header: small caps label, heading, optional intro.
 * Used across the site so every section starts on the same grid.
 */
export default function SectionHeading({
  label,
  title,
  intro,
  aside,
  className,
}: {
  label?: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-6 md:grid-cols-12 md:items-end md:gap-10",
        className
      )}
    >
      <div className="md:col-span-7">
        {label ? <p className="label">{label}</p> : null}
        <h2 className={cn("h2", label && "mt-4")}>{title}</h2>
      </div>
      {(intro || aside) && (
        <div className="md:col-span-5 md:pb-1">
          {intro ? (
            <p className="body max-w-[46ch] text-muted">{intro}</p>
          ) : null}
          {aside}
        </div>
      )}
    </div>
  );
}
