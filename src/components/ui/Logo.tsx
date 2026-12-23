import { cn } from "@/lib/utils";
import { site } from "@/config/site";
import Image from "next/image";

/** The supplied Kodeara artwork, used without alteration. */
export function LogoMark({
  size = 40,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image src="/logo.png" alt="" width={size} height={size} priority data-brand-mark className={cn("shrink-0 rounded-full", className)} />
  );
}

/** Mark + wordmark lockup. */
export function Logo({
  className,
  markClassName,
  name = site.name,
}: {
  className?: string;
  markClassName?: string;
  name?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark size={40} className={markClassName} />
      <span className="font-display text-[20px] font-semibold leading-none tracking-[-0.04em]">
        {name}
      </span>
    </span>
  );
}
