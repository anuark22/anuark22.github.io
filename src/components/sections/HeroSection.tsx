import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Github,
  Linkedin,
  MapPin,
  Server,
  Terminal,
} from 'lucide-react';
import {
  HERO_CAPABILITIES,
  HERO_CODE_TABS,
  PROFILE,
} from '../../data/portfolioData';
import {
  cascadeContainerVariants,
  cascadeItemVariants,
  EASE_OUT_EXPO,
} from '../motion/CascadePrimitives';
import { CodeBlock } from '../ui/CodeBlock';

export const HeroSection: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>(HERO_CODE_TABS[0].id);
  const currentTab =
    HERO_CODE_TABS.find((t) => t.id === activeTabId) ?? HERO_CODE_TABS[0];

  return (
    <section
      id="hero"
      aria-label="Overview"
      className="relative flex min-h-[calc(100vh-1rem)] flex-col justify-center pb-10 pt-24 sm:pb-12 sm:pt-28 lg:py-20"
    >
      <div className="layout-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Column: Cascade Narrative */}
          <motion.div
            variants={cascadeContainerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 xl:col-span-6"
          >
            {/* Status Pill */}
            <motion.div
              variants={cascadeItemVariants}
              className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-line bg-surface/85 px-3.5 py-1.5 text-xs font-medium text-ink-secondary shadow-sm backdrop-blur-md theme-surface"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-ink">{PROFILE.availability}</span>
              <span className="hidden text-ink-muted sm:inline">·</span>
              <span className="hidden items-center gap-1 text-ink-muted sm:inline-flex">
                <MapPin className="h-3 w-3 text-accent" />
                {PROFILE.location}
              </span>
            </motion.div>

            {/* Chapter tag */}
            <motion.div
              variants={cascadeItemVariants}
              className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent"
            >
              <span>01</span>
              <span className="h-px w-6 bg-accent/50" />
              <span>{PROFILE.role}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={cascadeItemVariants}
              className="font-display text-[clamp(2.2rem,4.2vw,4.15rem)] font-bold tracking-tight text-ink leading-[1.06]"
            >
              {PROFILE.headlinePrefix}{' '}
              <span className="bg-gradient-to-r from-sky-500 via-cyan-400 to-indigo-500 bg-clip-text text-transparent dark:from-sky-400 dark:via-cyan-300 dark:to-indigo-400">
                {PROFILE.headlineAccent}
              </span>
            </motion.h1>

            {/* Value Statement */}
            <motion.p
              variants={cascadeItemVariants}
              className="mt-4 max-w-xl text-[clamp(0.98rem,1.15vw,1.18rem)] leading-relaxed text-ink-secondary"
            >
              {PROFILE.tagline}
            </motion.p>

            {/* Capability Badges */}
            <motion.div
              variants={cascadeItemVariants}
              className="mt-5 flex flex-wrap gap-2"
            >
              {HERO_CAPABILITIES.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface/90 px-3 py-1.5 font-mono text-xs font-medium text-ink theme-surface"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                  {item}
                </span>
              ))}
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={cascadeItemVariants}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a
                href="#architecture"
                className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-glow transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Server className="h-4 w-4" />
                <span>Explore Pipeline</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink hover:border-accent/50 hover:bg-surface-elevated theme-surface"
              >
                <span>View Projects</span>
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Anuar Abutook on GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary hover:border-accent/50 hover:text-ink theme-surface"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Anuar Abutook on LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-ink-secondary hover:border-accent/50 hover:text-ink theme-surface"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Backend Code & Telemetry Console */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <div className="relative rounded-2xl border border-slate-700/75 bg-[#0B1221] p-3 text-slate-200 shadow-2xl ring-1 ring-white/5 sm:p-4">
              {/* Top Console Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="ml-1 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-sky-400" />
                    <span>backend-runtime</span>
                  </span>
                </div>

                {/* Live Telemetry Badge */}
                <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                  <Cpu className="h-3 w-3" />
                  <span>{currentTab.badge}</span>
                  <span className="text-slate-500">|</span>
                  <span>{currentTab.latency}</span>
                </div>
              </div>

              {/* Interactive Tab Switcher */}
              <div
                role="tablist"
                aria-label="Backend implementation preview tabs"
                className="mt-3 flex flex-wrap gap-1.5"
              >
                {HERO_CODE_TABS.map((tab) => {
                  const selected = tab.id === currentTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`relative rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
                        selected
                          ? 'text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="heroCodeTabPill"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          className="absolute inset-0 rounded-lg border border-sky-400/35 bg-sky-500/15"
                        />
                      )}
                      <span className="relative z-10">{tab.filename}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Code Pane */}
              <div className="mt-3">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0.35, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                >
                  <CodeBlock
                    code={currentTab.code}
                    language={currentTab.language}
                    className="max-h-[20rem] sm:max-h-[22rem]"
                  />
                </motion.div>
              </div>

              {/* Console Footer Telemetry Strip */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/90 bg-slate-950/65 px-3 py-2 font-mono text-[11px] text-slate-400">
                <span className="truncate text-sky-300">{currentTab.endpoint}</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {currentTab.status}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Cascade Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mt-8 flex justify-center lg:mt-10"
        >
          <a
            href="#about"
            className="group inline-flex flex-col items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted hover:text-accent"
          >
            <span>Scroll Cascade</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface/80 text-accent group-hover:border-accent/50 theme-surface"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
