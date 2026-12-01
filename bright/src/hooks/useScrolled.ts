import { useEffect, useState, type RefObject } from "react";

/**
 * True once the nearest scroll container of `ref` (MainLayout's <main>, falling back
 * to window) has scrolled past `threshold` px.
 */
export const useScrolled = (ref: RefObject<HTMLElement>, threshold = 40): boolean => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const container = ref.current?.closest("main") ?? null;
    const target: HTMLElement | Window = container ?? window;
    const read = () => (container ? container.scrollTop : window.scrollY);
    const onScroll = () => setScrolled(read() > threshold);
    onScroll();
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [ref, threshold]);

  return scrolled;
};
