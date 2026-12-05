import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

/**
 * Section header used across the site: monospaced index label, display heading
 * and an optional right-aligned description + action on wide screens.
 */
export default function SectionHead({
  index,
  label,
  title,
  description,
  action,
  className,
}: {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-9 border-b border-border pb-7 md:mb-12 md:pb-9", className)}>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <div className="max-w-[42ch]">
          <SectionLabel index={index} label={label} />
          <h2 className="display-2 mt-5">{title}</h2>
        </div>
        <div className="flex flex-col items-start gap-5 md:max-w-sm md:items-end md:text-right">
          {description ? <p className="lede md:text-right">{description}</p> : null}
          {action}
        </div>
      </div>
    </Reveal>
  );
}
