"use client";

import { useEffect, useRef, RefObject } from "react";

/**
 * On iOS, the browser scrolls the page when keyboard opens, hiding the header.
 * This hook:
 * 1. Sets container height to visualViewport.height (actual visible area)
 * 2. Only prevents scroll when keyboard is open (not always — allows pull-to-refresh)
 * 3. Returns a ref to attach to the container
 */
export function useViewportHeight(): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null);
  const keyboardOpenRef = useRef(false);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    const fullHeight = vv.height;

    const onScroll = () => {
      // Only prevent scroll when keyboard is open
      if (keyboardOpenRef.current) {
        window.scrollTo(0, 0);
      }
    };

    const update = () => {
      // Ignore zoom — only respond to keyboard (scale stays ~1)
      if (vv.scale > 1.01) return;

      // Keyboard is open if viewport shrunk significantly (>100px)
      keyboardOpenRef.current = vv.height < fullHeight - 100;

      if (ref.current) {
        ref.current.style.height = `${vv.height}px`;
      }

      if (keyboardOpenRef.current) {
        window.scrollTo(0, 0);
      }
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
