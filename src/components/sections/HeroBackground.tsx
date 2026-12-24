"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const SLIDE_DURATION_MS = 5500;

type HeroBackgroundProps = {
  /** Campus photos, discovered at build time. Always at least one. */
  images: string[];
  /** Campus video path, or null when none has been supplied. */
  video?: string | null;
  /** Controls overlay depth so homepage stays extra vivid and inner pages remain crisp. */
  variant?: "home" | "page";
};

/**
 * Shared hero background slideshow.
 *
 * Renders, in order of preference:
 *   1. the campus video, when `public/videos/campus.mp4` exists
 *   2. a flicker-free crossfading slideshow across all supplied campus photos
 *   3. a single static image
 *
 * Uses `active` + `prev` slide layering so the outgoing image remains solid
 * underneath while the incoming image fades in over 1.2s — preventing any
 * dark dip or flicker even when looping from the last slide back to the first.
 */
export function HeroBackground({
  images,
  video = null,
  variant = "home",
}: HeroBackgroundProps) {
  const [slide, setSlide] = React.useState({ active: 0, prev: 0 });
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const isSlideshow = !video && images.length > 1;

  // Preload every slide once on mount so transitions never flash blank.
  React.useEffect(() => {
    if (!isSlideshow) return;
    images.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [isSlideshow, images]);

  // Single timer with clean unmount teardown (safe under StrictMode).
  React.useEffect(() => {
    if (!isSlideshow) return;

    const id = window.setInterval(() => {
      setSlide((current) => ({
        prev: current.active,
        active: (current.active + 1) % images.length,
      }));
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(id);
  }, [isSlideshow, images.length]);

  React.useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.pause();
    }
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-brand-dark select-none"
      aria-hidden="true"
    >
      {video ? (
        <video
          ref={videoRef}
          className="size-full object-cover"
          poster={images[0]}
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={video} />
        </video>
      ) : (
        images.map((src, i) => {
          const isActive = i === slide.active;
          const isPrev = i === slide.prev && slide.prev !== slide.active;

          return (
            <div
              key={src}
              className={cn(
                "hero-slide absolute inset-0 bg-cover bg-center will-change-[opacity,transform]",
                isSlideshow && "transition-opacity duration-[1200ms] ease-in-out",
                isActive
                  ? "z-[2] opacity-100"
                  : isPrev
                    ? "z-[1] opacity-100"
                    : "z-0 opacity-0"
              )}
              style={{ backgroundImage: `url("${src}")` }}
            />
          );
        })
      )}

      {/* Subtle gradient overlay — keeps campus slideshow prominent while preserving readable foreground text. */}
      <div
        className={cn(
          "absolute inset-0 z-[3]",
          variant === "home"
            ? "bg-[linear-gradient(180deg,rgba(41,62,155,0.42)_0%,rgba(28,44,116,0.52)_55%,rgba(20,33,89,0.66)_100%)]"
            : "bg-[linear-gradient(90deg,rgba(41,62,155,0.64)_0%,rgba(28,44,116,0.56)_50%,rgba(41,62,155,0.66)_100%)]"
        )}
      />
      <div className="absolute inset-0 z-[3] bg-[radial-gradient(circle_at_85%_18%,rgba(177,229,243,0.22),transparent_44%)]" />
    </div>
  );
}
