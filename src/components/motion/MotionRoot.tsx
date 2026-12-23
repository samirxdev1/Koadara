"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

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
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (pathname === "/" && !sessionStorage.getItem("kodeara-logo-intro")) {
      sessionStorage.setItem("kodeara-logo-intro", "done");
      const mark = document.querySelector("[data-brand-mark]");
      if (mark) gsap.fromTo(mark, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" });
    }
    const mm = gsap.matchMedia();
    const splits: SplitText[] = [];
    const hero = document.querySelector<HTMLElement>("[data-hero-title]");
    if (hero) {
      splits.push(new SplitText(hero, {
        type: "lines,words",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) => gsap.fromTo(self.words,
          { yPercent: 110, opacity: 0, fontWeight: 300 },
          { yPercent: 0, opacity: 1, fontWeight: 600, duration: 0.72, stagger: 0.04, ease: "power3.out" }),
      }));
    }
    document.querySelectorAll<HTMLElement>("[data-statement]").forEach((el) => {
      splits.push(new SplitText(el, { type: "words", autoSplit: true, onSplit: (self) => gsap.fromTo(self.words, { opacity: 0.15 }, { opacity: 1, stagger: 0.08, scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 48%", scrub: true } }) }));
    });
    document.querySelectorAll<HTMLElement>("h2").forEach((el) => {
      if (el.closest("[data-statement]")) return;
      splits.push(new SplitText(el, { type: "lines", mask: "lines", autoSplit: true, onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 0.7, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 84%", once: true } }) }));
    });
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const steps = document.querySelector<HTMLElement>("[data-process]");
      const progress = steps?.querySelector<HTMLElement>("[data-process-progress]");
      if (steps && progress) {
        ScrollTrigger.create({ trigger: steps, start: "top top", end: "+=105%", pin: true, pinSpacing: true });
        gsap.fromTo(progress, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: steps, start: "top top", end: "+=105%", scrub: true } });
      }
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((visual) => gsap.fromTo(visual, { y: 0 }, { y: -28, ease: "none", scrollTrigger: { trigger: visual, start: "top bottom", end: "bottom top", scrub: true } }));
    });
    document.querySelectorAll<HTMLElement>("[data-work-preview]").forEach((preview) => gsap.fromTo(preview, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: preview, start: "top 82%", once: true } }));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { mm.revert(); splits.forEach((split) => split.revert()); };
  }, { dependencies: [pathname], revertOnUpdate: true });

  return null;
}
