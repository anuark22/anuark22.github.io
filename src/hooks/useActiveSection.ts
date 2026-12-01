import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'hero');

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const updateActiveFromVisibility = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 80) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      let bestId = '';
      let bestRatio = 0;

      for (const id of sectionIds) {
        const ratio = visibleRatios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveId(bestId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        updateActiveFromVisibility();
      },
      {
        rootMargin: '-18% 0px -32% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    const elements: HTMLElement[] = [];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        elements.push(el);
      }
    }

    const handleScrollBottom = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 64) {
        setActiveId(sectionIds[sectionIds.length - 1]);
      } else if (window.scrollY < 100) {
        setActiveId(sectionIds[0]);
      }
    };

    window.addEventListener('scroll', handleScrollBottom, { passive: true });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBottom);
    };
  }, [sectionIds]);

  return activeId;
}
