"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { conference, conferenceWindow, navItems } from "@/config";

const SRM_LOGO_SRC = "/images/WhatsApp Image 2026-12-24 at 1.10.51 PM.jpeg";

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* ── LEVEL 1: CONFERENCE IDENTITY HEADER ── */}
      <header className="w-full border-b border-border bg-white">
        <div className="container flex items-center justify-between gap-3 py-3 sm:gap-6 sm:py-3.5">
          {/* Left: AI-SGE 2027 Logo + Conference Name & Subtitle */}
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2.5 sm:gap-4"
          >
            <Image
              src="/images/aisge2027-logo.png"
              alt={`${conference.name} logo`}
              width={1254}
              height={1254}
              className="h-12 w-auto shrink-0 rounded-full object-contain sm:h-16 lg:h-18"
              priority
            />
            <div className="min-w-0">
              <span className="block text-lg font-black tracking-tight text-brand-dark transition-colors group-hover:text-brand sm:text-2xl lg:text-[1.65rem]">
                {conference.name}
              </span>
              <span className="hidden text-xs font-medium leading-snug text-muted-foreground sm:block md:text-[0.82rem] lg:max-w-md">
                AI and Sustainable Green Energy for Future Electrification
              </span>
            </div>
          </Link>

          {/* Centre / Right: Dates, Location & Hosting University Logo */}
          <div className="flex shrink-0 items-center gap-4 lg:gap-6">
            <div className="hidden flex-col items-end gap-1 text-right md:flex">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-dark lg:text-sm">
                <CalendarDays className="size-4 shrink-0 text-brand" />
                {conferenceWindow.display}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="size-3.5 shrink-0 text-brand" />
                {conference.host}, Kattankulathur, India
              </span>
            </div>

            <div className="hidden h-10 w-px bg-border md:block" aria-hidden="true" />

            <div className="shrink-0">
              <Image
                src={SRM_LOGO_SRC}
                alt={conference.host}
                width={544}
                height={184}
                className="h-8 w-auto object-contain sm:h-11 lg:h-13"
                priority
              />
            </div>
          </div>
        </div>

        {/* Compact mobile date & location strip */}
        <div className="border-t border-border/70 bg-muted/60 px-4 py-1.5 text-center md:hidden">
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-[11px] font-semibold text-brand-dark">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="size-3 text-brand" />
              {conferenceWindow.display}
            </span>
            <span aria-hidden="true" className="text-brand/50">
              •
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3 text-brand" />
              SRMIST, Kattankulathur, India
            </span>
          </p>
        </div>
      </header>

      {/* ── LEVEL 2: SEPARATE NAVIGATION BAR ── */}
      <div className="sticky top-0 z-50 w-full border-b border-white/10 bg-brand-dark text-white shadow-md">
        <div className="container">
          {/* Desktop horizontal navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-between gap-1 py-2 lg:flex"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-[0.84rem] font-semibold whitespace-nowrap transition-colors xl:px-3.5 xl:text-sm",
                    isActive
                      ? "bg-brand-light font-bold text-brand-dark shadow-xs"
                      : "text-white/90 hover:bg-white/10 hover:text-brand-light"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile & tablet navigation bar with collapsible Sheet */}
          <div className="flex h-12 items-center justify-between lg:hidden">
            <Link
              href="/"
              className="text-sm font-bold tracking-wide text-white"
            >
              {conference.name}
              <span className="ml-2 text-xs font-normal text-sky-cyan">
                Menu
              </span>
            </Link>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 border border-white/20 text-white hover:bg-white/10 hover:text-brand-light"
                  />
                }
              >
                <Menu className="size-4" />
                <span>Navigation</span>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-72 border-border bg-white p-0"
              >
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <div className="border-b border-border bg-brand-dark px-6 py-4 text-white">
                  <Link href="/" onClick={() => setIsOpen(false)}>
                    <span className="block text-lg font-black">
                      {conference.name}
                    </span>
                    <span className="text-xs text-sky-cyan">
                      {conferenceWindow.display} · Kattankulathur
                    </span>
                  </Link>
                </div>
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-1 p-4"
                >
                  <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    aria-current={pathname === "/" ? "page" : undefined}
                    className={cn(
                      "rounded-lg px-4 py-2.5 text-sm font-semibold text-brand-dark/85 transition-colors hover:bg-muted hover:text-brand-dark",
                      pathname === "/" &&
                        "bg-brand-light font-bold text-brand-dark"
                    )}
                  >
                    Home
                  </Link>
                  {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "rounded-lg px-4 py-2.5 text-sm font-semibold text-brand-dark/85 transition-colors hover:bg-muted hover:text-brand-dark",
                          isActive &&
                            "bg-brand-light font-bold text-brand-dark"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </>
  );
}
