import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

export default function SectionHeading({
  index,
  label,
  title,
  description,
  action,
  className,
}: {
  index?: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-8 border-b border-line pb-7 md:mb-10 md:pb-8",
        className
      )}
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <div className="max-w-2xl">
          <div className="eyebrow flex items-center gap-2.5">
            {index ? (
              <>
                <span>{index}</span>
                <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
              </>
            ) : null}
            <span>{label}</span>
          </div>
          <h2 className="display-2 mt-4">{title}</h2>
        </div>
        <div className="flex flex-col items-start gap-5 md:max-w-sm md:items-end md:text-right">
          {description ? <p className="lede">{description}</p> : null}
          {action}
        </div>
      </div>
    </Reveal>
  );
}
