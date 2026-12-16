"use client";

import { useEffect, useState } from "react";

/** Cycles through words with a soft blur-in. Static for reduced-motion users. */
export function RoleCycler({ words, interval = 2400 }: { words: readonly string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="relative inline-grid">
      {/* Reserve the width of the longest word so the line never jumps. */}
      {words.map((w) => (
        <span key={w} aria-hidden className="invisible col-start-1 row-start-1">
          {w}
        </span>
      ))}
      <span key={i} className="word-in col-start-1 row-start-1">
        {words[i]}
      </span>
    </span>
  );
}
