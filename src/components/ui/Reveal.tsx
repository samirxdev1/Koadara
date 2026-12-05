import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger offset in milliseconds. */
  delay?: number;
  /** Rendered element — defaults to a div. */
  as?: ElementType;
  style?: CSSProperties;
  id?: string;
};

/**
 * Server-rendered scroll-reveal marker. Adds `data-reveal`; the single GSAP
 * client layer (MotionRoot) picks it up. Without JS, the markup is plain and
 * fully visible.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  style,
  id,
}: RevealProps) {
  const Component = Tag as ElementType;
  return (
    <Component
      id={id}
      className={className}
      style={style}
      data-reveal=""
      data-reveal-delay={delay > 0 ? delay : undefined}
    >
      {children}
    </Component>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** Seconds between each direct child. */
  step?: number;
  as?: ElementType;
  id?: string;
};

/** Container whose direct children reveal in sequence. */
export function Stagger({
  children,
  className,
  step = 0.08,
  as: Tag = "div",
  id,
}: StaggerProps) {
  const Component = Tag as ElementType;
  return (
    <Component id={id} className={className} data-stagger={String(step)}>
      {children}
    </Component>
  );
}
