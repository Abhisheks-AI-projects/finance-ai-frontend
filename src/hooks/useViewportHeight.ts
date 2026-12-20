"use client";

import { useEffect, useRef, RefObject } from "react";

/**
 * On iOS, the browser scrolls the page when keyboard opens, hiding the header.
 * This hook:
 * 1. Sets container height to visualViewport.height (actual visible area)
 * 2. Forces window.scrollTo(0,0) to prevent iOS page scroll
 * 3. Returns a ref to attach to the container
 */
export function useViewportHeight(): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    const onScroll = () => {
      window.scrollTo(0, 0);
    };

    const update = () => {
      if (ref.current) {
        ref.current.style.height = `${vv.height}px`;
      }
      // Prevent iOS from scrolling page up
      window.scrollTo(0, 0);
    };

    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    window.addEventListener("scroll", onScroll);
    update();

    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return ref;
}
