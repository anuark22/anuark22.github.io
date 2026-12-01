import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Database, Layers, ShieldCheck } from 'lucide-react';
import {
  ENGINEERING_PILLARS,
  METRICS,
  type EngineeringPillar,
} from '../../data/portfolioData';
import {
  AnimatedCounter,
  CASCADE_VIEWPORT,
  cascadeContainerVariants,
  cascadeItemVariants,
  CascadeSection,
  SpotlightCard,
} from '../motion/CascadePrimitives';

const ICON_MAP: Record<EngineeringPillar['iconName'], React.ReactNode> = {
  database: <Database className="h-5 w-5 text-accent" />,
  layers: <Layers className="h-5 w-5 text-accent-secondary" />,
  shield: <ShieldCheck className="h-5 w-5 text-accent-emerald" />,
  activity: <Activity className="h-5 w-5 text-accent" />,
};

export const AboutCascadeSection: React.FC = () => {
  return (
    <CascadeSection
      id="about"
      chapterNumber="02"
      chapterLabel="Engineering Philosophy"
      title="From Frontend Curiosity to Dedicated Backend Architecture"
      subtitle="Starting my career in frontend development taught me how client apps consume APIs. Over the past 4+ years, I have focused deeply on C# and .NET backend engineering—designing reliable schemas, fast queries, and maintainable service layers."
    >
      {/* Cascading Metrics Row */}
      <motion.div
        variants={cascadeContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={CASCADE_VIEWPORT}
        className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5"
      >
        {METRICS.map((metric) => (
          <motion.div key={metric.label} variants={cascadeItemVariants}>
            <SpotlightCard className="h-full">
              <div className="font-display text-[clamp(2rem,3vw,2.75rem)] font-bold tracking-tight text-ink">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-accent sm:text-base">
                {metric.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {metric.detail}
              </p>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>

      {/* Four Engineering Pillars */}
      <motion.div
        variants={cascadeContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={CASCADE_VIEWPORT}
        className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5"
      >
        {ENGINEERING_PILLARS.map((pillar) => (
          <motion.div key={pillar.title} variants={cascadeItemVariants}>
            <SpotlightCard className="h-full">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface-elevated theme-surface">
                  {ICON_MAP[pillar.iconName]}
                </div>
                <span className="rounded-lg border border-line bg-surface-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-ink-secondary theme-surface">
                  {pillar.tag}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink sm:text-xl">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {pillar.description}
              </p>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>
    </CascadeSection>
  );
};
