import { cn } from "@/lib/utils";

/**
 * The visible column grid — the structural rule lines that give the site its
 * blueprint character. Purely decorative, aligned to the page shell.
 */
export default function Blueprint({
  columns = 12,
  className,
  fade = true,
}: {
  columns?: number;
  className?: string;
  /** Fade the rules out toward the bottom of the container. */
  fade?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={
        fade
          ? {
              maskImage:
                "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.55) 45%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.55) 45%, transparent 100%)",
            }
          : undefined
      }
    >
      <div className="shell h-full">
        <div
          className="grid h-full"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: columns }).map((_, i) => (
            <span
              key={i}
              className="border-l border-border/70 last:border-r last:border-border/70"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
