import * as React from "react";
import { HeroBackground } from "@/components/sections/HeroBackground";
import { getCampusImages } from "@/lib/media";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: React.ReactNode;
}) {
  const campusImages = getCampusImages();

  return (
    <section className="relative isolate overflow-hidden bg-brand-dark py-18 text-white lg:py-24">
      <HeroBackground images={campusImages} variant="page" />
      <div className="container relative mx-auto max-w-4xl text-center">
        <p className="hero-fade-in text-sm font-bold uppercase tracking-[0.22em] text-brand-light drop-shadow-[0_2px_6px_rgba(12,20,60,0.65)]">
          {eyebrow}
        </p>
        <h1 className="hero-fade-up hero-delay-100 mt-4 text-4xl font-black tracking-tight sm:text-5xl drop-shadow-[0_3px_10px_rgba(12,20,60,0.65)]">
          {title}
        </h1>
        <div className="hero-fade-in hero-delay-200 mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/90 drop-shadow-[0_2px_8px_rgba(12,20,60,0.65)]">
          {description}
        </div>
      </div>
    </section>
  );
}
