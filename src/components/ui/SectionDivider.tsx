"use client";

import React, { useRef } from "react";
import { useScroll, useTransform, motion, useReducedMotion } from "framer-motion";

export default function SectionDivider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 90%", "end 10%"],
  });

  const scaleX = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: 1,
        background: "#E0DED6", // light border
        position: "relative",
      }}
    >
      <motion.div
        style={
          prefersReducedMotion
            ? {
                display: "none",
              }
            : {
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "rgba(13, 15, 18, 0.15)", // subtle dark line
                transformOrigin: "left center",
                scaleX,
              }
        }
      />
    </div>
  );
}
