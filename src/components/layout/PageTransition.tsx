"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/**
 * Applies a subtle fade + slight upward entrance when switching pages
 * without interfering with Next.js App Router navigation or scroll state.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
