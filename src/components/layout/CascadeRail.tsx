import React from 'react';
import { motion } from 'framer-motion';
import { NAV_CHAPTERS } from '../../data/portfolioData';

interface CascadeRailProps {
  activeSection: string;
}

export const CascadeRail: React.FC<CascadeRailProps> = ({ activeSection }) => {
  const activeIndex = Math.max(
    0,
    NAV_CHAPTERS.findIndex((c) => c.id === activeSection)
  );

  return (
    <aside
      aria-label="Section cascade rail"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end 2xl:flex"
    >
      <div className="glass-panel relative flex flex-col items-end gap-1 rounded-2xl p-2 shadow-panel">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 right-[1.28rem] top-4 w-px bg-line"
        />

        {NAV_CHAPTERS.map((chapter, idx) => {
          const isActive = idx === activeIndex;
          const isVisited = idx < activeIndex;

          const labelTone = isActive
            ? 'font-semibold text-accent'
            : isVisited
              ? 'text-slate-600 dark:text-slate-300/85 group-hover:text-ink'
              : 'text-slate-500/75 dark:text-slate-400/65 group-hover:text-ink';

          const dotTone = isActive
            ? 'bg-accent'
            : isVisited
              ? 'bg-accent/55 group-hover:bg-accent'
              : 'bg-slate-400/65 dark:bg-slate-400/45 group-hover:scale-125 group-hover:bg-accent/80';

          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-label={`Jump to ${chapter.label}`}
              aria-current={isActive ? 'location' : undefined}
              className="group relative flex w-full items-center justify-end gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors duration-200 hover:bg-surface-elevated/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span
                className={`font-mono text-[11px] leading-none transition-colors duration-200 ${labelTone}`}
              >
                {chapter.label}
              </span>
              <span className="relative z-10 flex h-3 w-3 shrink-0 items-center justify-center">
                {isActive && (
                  <motion.span
                    layoutId="cascadeRailDot"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-accent/25 ring-2 ring-accent/60"
                  />
                )}
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-200 ${dotTone}`}
                />
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
};
