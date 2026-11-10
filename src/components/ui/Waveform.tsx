import { cn } from "@/lib/utils";

const HEIGHTS = [
  38, 62, 84, 46, 96, 70, 52, 88, 44, 74, 100, 58, 80, 40, 66, 92, 48, 76,
  56, 86, 42, 68, 94, 50, 78, 36,
];

/** Animated voice equalizer. Purely decorative. */
export default function Waveform({
  bars = 22,
  className,
  barClassName,
}: {
  bars?: number;
  className?: string;
  barClassName?: string;
}) {
  return (
    <div
      className={cn("wave h-8", className)}
      aria-hidden="true"
      role="presentation"
    >
      {Array.from({ length: bars }).map((_, i) => {
        const height = HEIGHTS[i % HEIGHTS.length];
        return (
          <span
            key={i}
            className={cn(barClassName)}
            style={
              {
                height: `${height}%`,
                animationDelay: `${(i % 9) * 0.09}s`,
                animationDuration: `${1 + (i % 5) * 0.13}s`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
