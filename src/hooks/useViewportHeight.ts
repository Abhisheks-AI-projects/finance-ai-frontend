"use client";

import { useEffect } from "react";

/**
 * Sets a CSS custom property --vh on <html> that tracks the visual viewport height.
 * On iOS Safari, this correctly shrinks when the keyboard opens,
 * unlike dvh/svh which don't update reliably.
 */
export function useViewportHeight() {
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;

    const update = () => {
      document.documentElement.style.setProperty(
        "--vh",
        `${viewport.height}px`
      );
    };

    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    update();

    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
    };
  }, []);
}
