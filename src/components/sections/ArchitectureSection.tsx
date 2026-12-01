import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Square, Workflow } from 'lucide-react';
import { PIPELINE_STAGES } from '../../data/portfolioData';
import {
  CASCADE_VIEWPORT,
  cascadeContainerVariants,
  cascadeItemVariants,
  CascadeSection,
  EASE_OUT_EXPO,
} from '../motion/CascadePrimitives';
import { CodeBlock } from '../ui/CodeBlock';

export const ArchitectureSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const currentStage = PIPELINE_STAGES[activeIndex] ?? PIPELINE_STAGES[0];

  useEffect(() => {
    if (!isSimulating) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 1700);

    return () => window.clearInterval(timer);
  }, [isSimulating]);

  const handleStageSelect = (index: number) => {
    setIsSimulating(false);
    setActiveIndex(index);
  };

  const toggleSimulation = () => {
    setIsSimulating((prev) => {
      if (!prev) {
        setActiveIndex(0);
      }
      return !prev;
    });
  };

  return (
    <CascadeSection
      id="architecture"
      chapterNumber="04"
      chapterLabel="Request Cascade"
      title="How a Request Flows Through My .NET Architecture"
      subtitle="Select any stage or simulate an end-to-end request cascade—from Brotli ingress and JWT validation down to scoped domain services, hybrid EF Core + Dapper persistence, and Sentry/NLog telemetry."
    >
      {/* Simulation Control Bar */}
      <motion.div
        variants={cascadeContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={CASCADE_VIEWPORT}
        className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface/85 px-4 py-3.5 shadow-sm theme-surface sm:px-5"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/15 text-accent">
            <Workflow className="h-5 w-5" />
          </div>
          <div>
            <div className="font-display text-sm font-bold text-ink sm:text-base">
              Interactive ASP.NET Core Request Pipeline
            </div>
            <div className="font-mono text-xs text-ink-secondary">
              Stage {currentStage.step} / 0{PIPELINE_STAGES.length} ·{' '}
              <span className="text-accent">{currentStage.title}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleSimulation}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm ${
            isSimulating
              ? 'border border-rose-500/40 bg-rose-500/15 text-rose-500 dark:text-rose-300'
              : 'bg-accent text-white shadow-glow'
          }`}
        >
          {isSimulating ? (
            <>
              <Square className="h-3.5 w-3.5 fill-current" />
              <span>Stop Cascade</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Simulate Request Cascade</span>
            </>
          )}
        </button>
      </motion.div>

      {/* Split Cascade Explorer */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: Vertical Interactive Stage Nodes */}
        <motion.div
          variants={cascadeContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={CASCADE_VIEWPORT}
          className="relative space-y-3 lg:col-span-5"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[1.65rem] top-6 w-px bg-line"
          />

          {PIPELINE_STAGES.map((stage, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <motion.button
                key={stage.id}
                type="button"
                variants={cascadeItemVariants}
                onClick={() => handleStageSelect(idx)}
                className={`group relative flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors theme-surface ${
                  isSelected
                    ? 'border-accent/60 bg-surface shadow-panel'
                    : 'border-line bg-surface/70 hover:border-accent/35 hover:bg-surface'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="pipelineActiveGlow"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-accent/35"
                  />
                )}

                <span
                  className={`relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold transition-colors ${
                    isSelected
                      ? 'border-accent bg-accent text-white shadow-glow'
                      : 'border-line bg-surface-elevated text-ink-secondary group-hover:border-accent/50 group-hover:text-ink'
                  }`}
                >
                  {stage.step}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-ink sm:text-base">
                      {stage.title}
                    </span>
                    <span className="rounded-md border border-line bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-accent theme-surface">
                      {stage.latencyMs}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-ink-muted">
                    {stage.layer}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Right: Sticky Live Code & Pattern Inspector */}
        <div className="lg:sticky lg:top-28 lg:col-span-7">
          <div className="rounded-2xl border border-line bg-surface/95 p-5 shadow-panel theme-surface sm:p-6">
            <motion.div
              key={currentStage.id}
              initial={{ opacity: 0.35, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                    Stage {currentStage.step} · {currentStage.layer}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl">
                    {currentStage.title}
                  </h3>
                </div>

                <span className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Stage Overhead: {currentStage.latencyMs}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {currentStage.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {currentStage.patterns.map((pattern) => (
                  <span
                    key={pattern}
                    className="rounded-lg border border-line bg-surface-elevated px-2.5 py-1 font-mono text-xs text-ink theme-surface"
                  >
                    {pattern}
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between font-mono text-xs text-ink-muted">
                  <span>{currentStage.snippetTitle}</span>
                  <span>C# / ASP.NET Core</span>
                </div>
                <CodeBlock code={currentStage.snippet} language="csharp" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </CascadeSection>
  );
};
