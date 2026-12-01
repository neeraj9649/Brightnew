import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Scroll-snap carousel helper: a ref for the track, whether we're at either edge
 * (to show/hide arrows), and a scroll(±1) that moves one card. `resetKey` change scrolls back to start.
 */
export const useHorizontalScroll = <T extends HTMLElement>(resetKey?: unknown, gap = 16) => {
  const ref = useRef<T>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const update = useCallback(() => {
    const t = ref.current;
    if (t) setEdges({ start: t.scrollLeft <= 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    ref.current?.scrollTo({ left: 0 });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [resetKey, update]);

  const scroll = (dir: 1 | -1) => {
    const t = ref.current;
    const card = t?.firstElementChild as HTMLElement | null;
    if (t && card) t.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return { ref, edges, onScroll: update, scroll };
};
