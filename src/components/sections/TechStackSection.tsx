import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  TECH_CATEGORIES,
  TECH_STACK,
  type TechCategory,
  type TechItem,
} from '../../data/portfolioData';
import {
  CASCADE_VIEWPORT,
  cascadeContainerVariants,
  cascadeItemVariants,
  CascadeSection,
  EASE_OUT_EXPO,
  SpotlightCard,
} from '../motion/CascadePrimitives';

const TIER_STYLES: Record<TechItem['tier'], string> = {
  Core: 'border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-300',
  'Daily Driver':
    'border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300',
  Production:
    'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  Supporting:
    'border-line bg-surface-elevated text-ink-secondary',
};

export const TechStackSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>('All');

  const filteredTech = useMemo(() => {
    if (selectedCategory === 'All') return TECH_STACK;
    return TECH_STACK.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <CascadeSection
      id="stack"
      chapterNumber="03"
      chapterLabel="Technical Arsenal"
      title="Backend Stack Built for Throughput & Clarity"
      subtitle="Filter across core C# runtimes, hybrid Entity Framework Core + Dapper persistence, real-time SignalR messaging, security middleware, and developer tooling."
    >
      {/* Category Filter Bar */}
      <motion.div
        variants={cascadeContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={CASCADE_VIEWPORT}
        className="mb-8 flex flex-wrap gap-2"
      >
        {TECH_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <motion.button
              key={category}
              type="button"
              variants={cascadeItemVariants}
              onClick={() => setSelectedCategory(category)}
              className={`relative rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                isSelected
                  ? 'border-accent/50 text-ink'
                  : 'border-line bg-surface/75 text-ink-secondary hover:border-accent/30 hover:text-ink theme-surface'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="stackCategoryPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-accent/15"
                />
              )}
              <span>{category}</span>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Animated Cascade Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredTech.map((tech, index) => (
            <motion.div
              key={tech.name}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{
                duration: 0.35,
                delay: Math.min(index * 0.025, 0.22),
                ease: EASE_OUT_EXPO,
              }}
            >
              <SpotlightCard className="flex h-full flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[11px] text-ink-muted">
                      {tech.category}
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${TIER_STYLES[tech.tier]}`}
                    >
                      {tech.tier}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold text-ink">
                    {tech.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {tech.summary}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </CascadeSection>
  );
};
