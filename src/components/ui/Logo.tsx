import { cn } from "@/lib/utils";

/** The Kodeara mark — same four-point star used across the brand. */
export function LogoMark({
  size = 22,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path
        d="M12 2L12.5 9.5L20 10L12.5 10.5L12 18L11.5 10.5L4 10L11.5 9.5L12 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Mark + wordmark lockup. */
export function Logo({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark
        size={20}
        className={cn(
          "transition-transform duration-700 ease-smooth group-hover:rotate-90",
          markClassName
        )}
      />
      <span className="font-sans text-[15px] font-semibold uppercase leading-none tracking-[0.3em]">
        Kodeara
      </span>
    </span>
  );
}
