import Link from "next/link";
import { cn } from "@/lib/utils";

const STAR = "M12 2.4 13.5 9.2 20 12 13.5 14.8 12 21.6 10.5 14.8 4 12 10.5 9.2Z";

export function LogoMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={STAR} fill="currentColor" />
    </svg>
  );
}

export default function Logo({
  className,
  showName = true,
}: {
  className?: string;
  showName?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Kodeara — home"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-ink text-paper">
        <LogoMark size={17} />
      </span>
      {showName ? (
        <span className="text-[15px] font-semibold uppercase tracking-[0.16em] text-ink">
          Kodeara
        </span>
      ) : null}
    </Link>
  );
}
