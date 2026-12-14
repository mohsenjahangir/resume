import { useEffect, useState } from "react";

/** Tracks which of the given section ids is most visible near the top of the viewport. */
export function useActiveSection(ids: readonly string[], initial = ids[0]): string {
  const [active, setActive] = useState(initial);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
