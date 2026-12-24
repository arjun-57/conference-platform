"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type RevealVariant = "fade-up" | "fade-in" | "slide-left" | "slide-right";

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: RevealVariant;
  /** Delay in milliseconds for staggered card/list reveals. */
  delay?: number;
  children: React.ReactNode;
}

/**
 * Scroll-triggered entrance animation using IntersectionObserver.
 *
 * Uses a `data-reveal` DOM attribute (`"hidden"` -> `"visible"`) rather than
 * React state in `useEffect`, avoiding cascading re-renders while ensuring
 * above-the-fold and no-JS content renders immediately without flicker.
 */
export function Reveal({
  variant = "fade-up",
  delay = 0,
  className,
  style,
  children,
  ...props
}: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    // Already in or above the viewport on load — keep visible immediately.
    if (rect.top < window.innerHeight * 0.96) {
      return;
    }

    el.dataset.reveal = "hidden";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.reveal = "visible";
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal-variant={variant}
      className={cn("reveal-item", className)}
      style={{
        transitionDelay: delay > 0 ? `${delay}ms` : undefined,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
