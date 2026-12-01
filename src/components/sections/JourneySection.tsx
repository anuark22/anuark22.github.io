import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Award,
  Briefcase,
  ExternalLink,
  GraduationCap,
  Languages,
  MapPin,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE_ROLES,
  LANGUAGES,
} from '../../data/portfolioData';
import {
  CASCADE_VIEWPORT,
  cascadeContainerVariants,
  cascadeItemVariants,
  CascadeSection,
  SpotlightCard,
} from '../motion/CascadePrimitives';

export const JourneySection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 65%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <CascadeSection
      id="experience"
      chapterNumber="05"
      chapterLabel="Career & Credentials"
      title="4+ Years of Dedicated Backend Engineering"
      subtitle="From remote web development roots to full-time C# and .NET backend engineering across SQL Server, MySQL, MongoDB, Dapper, and Entity Framework."
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Sticky Summary */}
        <motion.div
          variants={cascadeContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={CASCADE_VIEWPORT}
          className="lg:sticky lg:top-28 lg:col-span-4"
        >
          <motion.div variants={cascadeItemVariants}>
            <SpotlightCard className="p-6">
              <div className="inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs font-semibold text-accent">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Remote-Proven Track Record</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-ink">
                Consistent Delivery Across Distributed Teams
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                Collaborating remotely across Costa Rica, Venezuela, and independent engagements—shipping structured C#/.NET APIs, database migrations, and real-time services with strong ownership and punctuality.
              </p>

              <div className="mt-5 space-y-2.5 border-t border-line pt-4 font-mono text-xs text-ink-secondary">
                <div className="flex items-center justify-between">
                  <span>Primary Stack</span>
                  <span className="text-ink font-semibold">C# · .NET · ASP.NET</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>ORMs</span>
                  <span className="text-ink font-semibold">Dapper &amp; EF Core</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Databases</span>
                  <span className="text-ink font-semibold">SQL Server · MySQL · MongoDB</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Cloud &amp; Ops</span>
                  <span className="text-ink font-semibold">Azure · Docker</span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </motion.div>

        {/* Right Scroll-Linked Cascade Timeline */}
        <div ref={timelineRef} className="relative pl-6 sm:pl-9 lg:col-span-8">
          {/* Static Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-2 top-3 w-[2px] rounded-full bg-line sm:left-3"
          />
          {/* Live Scroll-Linked Fill */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY }}
            className="absolute bottom-4 left-2 top-3 w-[2px] origin-top rounded-full bg-gradient-to-b from-sky-400 via-indigo-500 to-emerald-400 sm:left-3"
          />

          <motion.div
            variants={cascadeContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={CASCADE_VIEWPORT}
            className="space-y-6"
          >
            {EXPERIENCE_ROLES.map((item) => (
              <motion.div
                key={`${item.company}-${item.period}`}
                variants={cascadeItemVariants}
                className="relative"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.35rem] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-canvas shadow-glow sm:-left-[1.85rem]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>

                <SpotlightCard className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      {item.step}
                    </span>
                    <span className="rounded-lg border border-line bg-surface-elevated px-2.5 py-1 font-mono text-xs text-ink-secondary theme-surface">
                      {item.period}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                      {item.role} ·{' '}
                      <span className="text-accent">{item.company}</span>
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                      <MapPin className="h-3.5 w-3.5 text-accent" />
                      {item.location} · {item.employmentType}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-line bg-surface-elevated px-2.5 py-1 font-mono text-xs text-ink theme-surface"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Education, Credentials & Languages Cascade Strip */}
      <motion.div
        variants={cascadeContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={CASCADE_VIEWPORT}
        className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5"
      >
        <motion.div variants={cascadeItemVariants}>
          <SpotlightCard className="flex h-full flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  <GraduationCap className="h-4 w-4" />
                  Education
                </span>
                <span className="rounded-lg border border-line bg-surface-elevated px-2.5 py-1 font-mono text-xs text-ink-secondary theme-surface">
                  {EDUCATION.period}
                </span>
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-ink">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                {EDUCATION.institution}
              </p>
            </div>
            <div className="mt-4 font-mono text-xs text-ink-muted">
              {EDUCATION.field} · {EDUCATION.location}
            </div>
          </SpotlightCard>
        </motion.div>

        {CERTIFICATIONS.map((cert) => (
          <motion.div key={cert.title} variants={cascadeItemVariants}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-emerald">
                    <Award className="h-4 w-4" />
                    Certification
                  </span>
                  <span className="rounded-lg border border-line bg-surface-elevated px-2.5 py-1 font-mono text-xs text-ink-secondary theme-surface">
                    {cert.issuedDate} · {cert.score}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">
                  Issued by {cert.issuer}
                </p>
              </div>
              <div className="mt-4">
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent hover:underline"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}

        <motion.div variants={cascadeItemVariants}>
          <SpotlightCard className="flex h-full flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-secondary">
                  <Languages className="h-4 w-4" />
                  Languages
                </span>
                <span className="rounded-lg border border-line bg-surface-elevated px-2.5 py-1 font-mono text-xs text-ink-secondary theme-surface">
                  Remote Ready
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.language}
                    className="rounded-xl border border-line bg-surface-elevated/80 px-3.5 py-2.5 theme-surface"
                  >
                    <div className="font-display text-sm font-bold text-ink">
                      {lang.language}
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-ink-secondary">
                      {lang.level}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </motion.div>
    </CascadeSection>
  );
};
