import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import {
  CASCADE_VIEWPORT,
  cascadeContainerVariants,
  cascadeItemVariants,
  CascadeSection,
  SpotlightCard,
} from '../motion/CascadePrimitives';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedAltEmail, setCopiedAltEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are denied
    }
  };

  const handleCopyAltEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.secondaryEmail);
      setCopiedAltEmail(true);
      window.setTimeout(() => setCopiedAltEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are denied
    }
  };

  return (
    <CascadeSection
      id="contact"
      chapterNumber="07"
      chapterLabel="Connect"
      title="Let’s Build Reliable Backend Systems Together"
      subtitle="Available for remote C# / .NET backend opportunities, API architecture consulting, and database performance engineering."
    >
      <motion.div
        variants={cascadeContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={CASCADE_VIEWPORT}
        className="grid grid-cols-1 gap-5 lg:grid-cols-12"
      >
        {/* Left Column: Direct Email Card */}
        <motion.div variants={cascadeItemVariants} className="lg:col-span-6">
          <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  <Mail className="h-4 w-4" />
                  Direct Email
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Open to Remote
                </span>
              </div>

              <div className="mt-4 font-display text-lg font-bold text-ink break-all sm:text-xl">
                {PROFILE.email}
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-secondary">
                <span>Alternate:</span>
                <span className="text-ink">{PROFILE.secondaryEmail}</span>
                <button
                  type="button"
                  onClick={handleCopyAltEmail}
                  aria-label="Copy alternate email"
                  className="inline-flex items-center gap-1 rounded-md border border-line bg-surface-elevated px-2 py-0.5 text-[11px] font-medium text-ink-secondary hover:border-accent/50 hover:text-accent theme-surface"
                >
                  {copiedAltEmail ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                Copy my email with one click or launch your mail app directly.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-ink hover:border-accent/50 hover:text-accent theme-surface sm:text-sm"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-accent/15 px-4 py-2.5 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-white sm:text-sm"
              >
                <span>Open Mail App</span>
              </a>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right Column: Matched-Height Social Channel Cards */}
        <motion.div
          variants={cascadeItemVariants}
          className="flex flex-col justify-between gap-5 lg:col-span-6"
        >
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-1 items-center justify-between rounded-2xl border border-line bg-surface/90 p-6 shadow-sm hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-panel theme-surface"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface-elevated text-accent">
                <Linkedin className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-base font-bold text-ink">
                  LinkedIn
                </div>
                <div className="mt-0.5 font-mono text-xs text-ink-muted">
                  /in/anuarabutook
                </div>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-accent transition-transform duration-200 group-hover:translate-x-1">
              Connect →
            </span>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-1 items-center justify-between rounded-2xl border border-line bg-surface/90 p-6 shadow-sm hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-panel theme-surface"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface-elevated text-ink">
                <Github className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-base font-bold text-ink">
                  GitHub
                </div>
                <div className="mt-0.5 font-mono text-xs text-ink-muted">
                  @anuark22
                </div>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-accent transition-transform duration-200 group-hover:translate-x-1">
              Inspect Code →
            </span>
          </a>
        </motion.div>
      </motion.div>
    </CascadeSection>
  );
};
