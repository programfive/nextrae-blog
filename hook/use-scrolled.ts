import { useEffect, useRef, useState } from "react";

export function useScrolled(threshold: number = 0) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

export function useClickOutside<T extends HTMLElement, I extends HTMLElement = HTMLElement>(
  onOutside: () => void,
  ignoreRefs: Array<React.RefObject<I | null>> = []
) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    function handleDown(e: MouseEvent) {
      const target = e.target as Node;
      if (!ref.current) return;
      if (ref.current.contains(target)) return;
      if (ignoreRefs.some((r) => r.current && r.current.contains(target))) return;
      onOutside();
    }
    document.addEventListener("mousedown", handleDown);
    return () => document.removeEventListener("mousedown", handleDown);
  }, [onOutside, ignoreRefs]);
  return ref;
}

