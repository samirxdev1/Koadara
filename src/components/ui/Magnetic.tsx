"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";

interface MagneticProps {
  children: React.ReactElement;
  intensity?: number;
}

export default function Magnetic({ children, intensity = 0.5 }: MagneticProps) {
  const magneticRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const element = magneticRef.current;
    if (!element) return;

    const childElement = element.firstElementChild as HTMLElement;
    if (!childElement) return;

    const xTo = gsap.quickTo(childElement, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
    const yTo = gsap.quickTo(childElement, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } = element.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      xTo(x * intensity);
      yTo(y * intensity);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [intensity]);

  return (
    <div ref={magneticRef} style={{ display: "inline-flex" }}>
      {children}
    </div>
  );
}
