import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/** Page scroll progress as a percentage with one decimal of precision (a primitive, so snapshots are stable). */
function getSnapshot(): number {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.round((window.scrollY / max) * 1000) / 10 : 0;
}

export function useScrollProgress(): number {
  return useSyncExternalStore(subscribe, getSnapshot, () => 0);
}
