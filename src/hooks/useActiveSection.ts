import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visibleRatios = new Map<string, number>();

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });

          let bestId = activeId;
          let bestRatio = 0;
          visibleRatios.forEach((ratio, sectionId) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = sectionId;
            }
          });
          if (bestRatio > 0) {
            setActiveId(bestId);
          }
        },
        {
          rootMargin: '-20% 0px -45% 0px',
          threshold: [0, 0.1, 0.25, 0.5, 0.75],
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join(',')]);

  return activeId;
}
