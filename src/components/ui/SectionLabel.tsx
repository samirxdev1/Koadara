import { cn } from "@/lib/utils";

/**
 * The section marker used across the site — a monospaced "01 / Services"
 * label that anchors the blueprint concept. Server component, no JS.
 */
export default function SectionLabel({
  index,
  label,
  tone = "default",
  className,
}: {
  index?: string;
  label: string;
  tone?: "default" | "ink";
  className?: string;
}) {
  return (
    <p className={cn("label flex items-center gap-2", className)}>
      {index ? (
        <>
          <span
            className={cn(
              "tabular-nums",
              tone === "ink" ? "text-white/75" : "text-text"
            )}
          >
            {index}
          </span>
          <span aria-hidden="true" className="opacity-40">
            /
          </span>
        </>
      ) : null}
      <span className={tone === "ink" ? "text-white/50" : undefined}>{label}</span>
    </p>
  );
}
