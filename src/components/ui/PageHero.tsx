import type { ReactNode } from "react";
import Blueprint from "@/components/ui/Blueprint";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Reveal from "@/components/ui/Reveal";

/**
 * Inner-page hero. One `h1` per page, a visible breadcrumb trail, and an
 * optional aside column so the composition stays asymmetric rather than centred.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  breadcrumbs,
  actions,
  aside,
}: {
  eyebrow: string;
  /** The page's single H1. */
  title: string;
  lede: string;
  breadcrumbs?: { name: string; href: string }[];
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-[68px] md:pt-[76px]">
      <Blueprint className="h-[560px]" />
      <div className="shell relative pb-12 pt-12 md:pb-16 md:pt-16">
        {breadcrumbs?.length ? (
          <Reveal className="mb-8">
            <Breadcrumbs items={breadcrumbs} />
          </Reveal>
        ) : null}

        <div className="grid grid-cols-12 items-end gap-8 md:gap-10">
          <Reveal className={aside ? "col-span-12 lg:col-span-7" : "col-span-12"}>
            <p className="label flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {eyebrow}
            </p>
            <h1 className="display-1 mt-6 max-w-[20ch]">{title}</h1>
            <p className="lede mt-6 max-w-[52ch] text-[15px] md:text-[16px]">
              {lede}
            </p>
            {actions ? (
              <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
            ) : null}
          </Reveal>

          {aside ? (
            <Reveal className="col-span-12 lg:col-span-5" delay={80}>
              {aside}
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
