"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * The single client component that owns the page-level motion layer.
 *
 * Everything else on the site is a server component that simply tags an
 * element with `data-reveal` (single) or `data-stagger` (children stagger).
 * Nothing is hidden until this component mounts, so the page is fully readable
 * with JavaScript disabled — and with `prefers-reduced-motion: reduce` it
 * never hides anything at all.
 *
 * Guarantees enforced here:
 *  · plugins registered exactly once
 *  · every tween lives inside a gsap.context() and is reverted on route change
 *  · ScrollTriggers are killed with the context, never leaked
 *  · positions are recalculated after webfonts settle
 *  · only transform / opacity are animated; scroll is never hijacked
 */
export default function MotionRoot() {
  const pathname = usePathname();

  // Register the plugin and flag the document once per page load.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    root.classList.add("js-motion");
    return () => {
      root.classList.remove("js-motion");
    };
  }, []);

  // Build (and tear down) the reveal layer for the current route.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const delay = Number(el.dataset.revealDelay ?? 0) / 1000;
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay,
            ease: "power2.out",
            overwrite: "auto",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        const items = Array.from(group.children) as HTMLElement[];
        if (!items.length) return;
        gsap.fromTo(
          items,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            stagger: Number(group.dataset.stagger ?? 0.08),
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          }
        );
      });
    }, root);

    // Recalculate once the webfonts have settled so triggers don't sit high.
    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
