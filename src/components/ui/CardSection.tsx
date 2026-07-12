"use client";

import React, { useRef } from "react";
import { useScroll, useTransform, motion, useReducedMotion } from "framer-motion";

export default function CardSection({
  children,
  index,
  bgColor = "white",
}: {
  children: React.ReactNode;
  index: number;
  bgColor?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.98, 1, 0.96]);
  const y = useTransform(scrollYProgress, [0, 1], ["0px", "-40px"]);
  const borderRadius = useTransform(scrollYProgress, [0.5, 1], ["0px", "16px"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.8]);

  return (
    <motion.div
      ref={containerRef}
      className="motion-section"
      style={
        prefersReducedMotion
          ? {
              background: bgColor,
              position: "relative",
              zIndex: index,
            }
          : {
              scale,
              y,
              borderRadius,
              opacity,
              background: bgColor,
              position: "relative",
              zIndex: index,
              transformOrigin: "top center",
            }
      }
    >
      {children}
    </motion.div>
  );
}
