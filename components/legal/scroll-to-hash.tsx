"use client";

import { useEffect } from "react";

/**
 * Moves the page to the part named after "#" in the address.
 * The browser sometimes skips this while the page is still loading.
 */
export function ScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;

    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "instant", block: "start" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return null;
}
