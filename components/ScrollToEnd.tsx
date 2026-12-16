"use client";

import { useEffect, useRef } from "react";

/** A horizontal scroller that starts at its right edge (the most recent weeks). */
export function ScrollToEnd({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);
  return (
    <div ref={ref} className={className} tabIndex={0} aria-label="Contribution calendar, scrollable">
      {children}
    </div>
  );
}
