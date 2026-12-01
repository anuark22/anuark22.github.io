import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  Server,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  HYBRID_BLUEPRINT_CODE,
  PROJECTS,
  type ProjectItem,
} from '../../data/portfolioData';
import {
  CASCADE_VIEWPORT,
  cascadeContainerVariants,
  cascadeItemVariants,
  CascadeSection,
  EASE_OUT_EXPO,
  SpotlightCard,
} from '../motion/CascadePrimitives';
import { CodeBlock } from '../ui/CodeBlock';

export const ProjectsSection: React.FC = () => {
  const [blueprintOpen, setBlueprintOpen] = useState(false);
  const [blueprintTab, setBlueprintTab] = useState<'efcore' | 'dapper'>('efcore');

  const flagship = PROJECTS.find((p) => p.kind === 'flagship');
  const secondaryProjects = PROJECTS.filter((p) => p.kind !== 'flagship');

  useEffect(() => {
    if (!blueprintOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBlueprintOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [blueprintOpen]);

  const renderProjectAction = (project: ProjectItem) => {
    if (project.kind === 'blueprint') {
      return (
        <button
          type="button"
          onClick={() => setBlueprintOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-accent/15 px-4 py-2.5 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-white sm:text-sm"
        >
          <Code2 className="h-4 w-4" />
          <span>{project.ctaLabel}</span>
        </button>
      );
    }

    if (project.kind === 'production') {
      return (
        <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
          <ShieldCheck className="h-4 w-4" />
          <span>{project.ctaLabel}</span>
        </span>
      );
    }

    if (!project.repoUrl) return null;

    return (
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent sm:text-sm theme-surface"
      >
        <span>{project.ctaLabel}</span>
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    );
  };

  return (
    <CascadeSection
      id="projects"
      chapterNumber="06"
      chapterLabel="Selected Work"
      title="Backend Systems & Real-World Architecture"
      subtitle="Verified GitHub projects and architectural patterns showcasing .NET 8 Web APIs, Dapper + Entity Framework Core persistence, SignalR real-time messaging, and clean service design."
    >
      {/* Flagship Case Study */}
      {flagship && (
        <motion.div
          variants={cascadeContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={CASCADE_VIEWPORT}
          className="mb-6"
        >
          <motion.div variants={cascadeItemVariants}>
            <SpotlightCard className="overflow-hidden p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/15 px-3 py-1 font-mono text-xs font-semibold text-accent">
                    <Server className="h-3.5 w-3.5" />
                    <span>{flagship.subtitle}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
                    {flagship.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {flagship.description}
                  </p>
                </div>

                {flagship.metrics && (
                  <div className="grid shrink-0 grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
                    {flagship.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-line bg-surface-elevated px-4 py-3 text-center theme-surface"
                      >
                        <div className="font-display text-xl font-bold text-accent">
                          {m.value}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-ink-muted">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Animated Architecture Flow Strip */}
              {flagship.architectureFlow && (
                <div className="mt-6 rounded-2xl border border-line bg-surface-elevated/80 p-4 theme-surface">
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    <Layers className="h-3.5 w-3.5 text-accent" />
                    <span>Multi-Layer System Flow</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {flagship.architectureFlow.map((node, index) => (
                      <span
                        key={node}
                        className="inline-flex items-center gap-2"
                      >
                        {index > 0 && (
                          <ArrowRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-accent"
                          />
                        )}
                        <span className="rounded-lg border border-accent/25 bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink shadow-sm theme-surface">
                          {node}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlights */}
              <ul className="mt-6 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                {flagship.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <div className="flex flex-wrap gap-2">
                  {flagship.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-line bg-surface-elevated px-2.5 py-1 font-mono text-xs text-ink theme-surface"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {flagship.repoUrl && (
                  <a
                    href={flagship.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-white shadow-glow transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
                  >
                    <FolderGit2 className="h-4 w-4" />
                    <span>{flagship.ctaLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </SpotlightCard>
          </motion.div>
        </motion.div>
      )}

      {/* Secondary 2x2 Bento Grid */}
      <motion.div
        variants={cascadeContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={CASCADE_VIEWPORT}
        className="grid grid-cols-1 gap-5 md:grid-cols-2"
      >
        {secondaryProjects.map((project) => (
          <motion.div key={project.id} variants={cascadeItemVariants}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  {project.subtitle}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {project.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-4 border-t border-line pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-surface-elevated px-2 py-1 font-mono text-[11px] text-ink theme-surface"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div>{renderProjectAction(project)}</div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>

      {/* Interactive Blueprint Modal */}
      <AnimatePresence>
        {blueprintOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBlueprintOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="blueprint-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-2xl border border-line bg-surface p-5 shadow-2xl theme-surface sm:p-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                    Architecture Blueprint
                  </span>
                  <h4
                    id="blueprint-modal-title"
                    className="mt-1 font-display text-xl font-bold text-ink"
                  >
                    EF Core + Dapper Hybrid Data Access Pattern
                  </h4>
                </div>

                <button
                  type="button"
                  onClick={() => setBlueprintOpen(false)}
                  aria-label="Close blueprint modal"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-elevated text-ink-secondary hover:border-accent/50 hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Choose the right tool per operation: Entity Framework Core handles rich domain validation, change tracking, and ACID commits, while Dapper executes high-speed, zero-tracking read projections.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setBlueprintTab('efcore')}
                  className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                    blueprintTab === 'efcore'
                      ? 'border-accent bg-accent/15 text-accent'
                      : 'border-line bg-surface-elevated text-ink-secondary hover:text-ink'
                  }`}
                >
                  EF Core Transactional Write
                </button>
                <button
                  type="button"
                  onClick={() => setBlueprintTab('dapper')}
                  className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                    blueprintTab === 'dapper'
                      ? 'border-accent bg-accent/15 text-accent'
                      : 'border-line bg-surface-elevated text-ink-secondary hover:text-ink'
                  }`}
                >
                  Dapper Read Projection
                </button>
              </div>

              <div className="mt-4">
                <div className="mb-2 font-mono text-xs text-ink-muted">
                  {blueprintTab === 'efcore'
                    ? HYBRID_BLUEPRINT_CODE.efCoreTitle
                    : HYBRID_BLUEPRINT_CODE.dapperTitle}
                </div>
                <CodeBlock
                  code={
                    blueprintTab === 'efcore'
                      ? HYBRID_BLUEPRINT_CODE.efCoreCode
                      : HYBRID_BLUEPRINT_CODE.dapperCode
                  }
                  language="csharp"
                  className="max-h-[22rem]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </CascadeSection>
  );
};
