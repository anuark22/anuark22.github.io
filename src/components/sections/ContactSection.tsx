import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import {
  CASCADE_VIEWPORT,
  cascadeContainerVariants,
  cascadeItemVariants,
  CascadeSection,
  EASE_OUT_EXPO,
  SpotlightCard,
} from '../motion/CascadePrimitives';

const TOPICS = [
  'Backend .NET Role',
  'API Architecture',
  'Database & Performance',
  'Consulting',
] as const;

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedAltEmail, setCopiedAltEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>(TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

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

  const formattedMessage = `Topic: ${selectedTopic}\nFrom: ${name || 'Visitor'} (${email || 'no-email'})\n\n${message}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setSubmitted(false);
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email.trim())) {
      setSubmitted(false);
      setError('Please enter a valid email address.');
      return;
    }
    setError('');

    const subject = encodeURIComponent(`[Portfolio] ${selectedTopic} — ${name.trim()}`);
    const body = encodeURIComponent(formattedMessage);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const handleCopyFormatted = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      // Ignore clipboard failure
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
        className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8"
      >
        {/* Left Column: Direct Channels */}
        <motion.div
          variants={cascadeItemVariants}
          className="space-y-4 lg:col-span-5"
        >
          <SpotlightCard className="p-6">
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

            <div className="mt-3 font-display text-lg font-bold text-ink break-all">
              {PROFILE.email}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-xs text-ink-secondary">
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
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
              Copy my email with one click or compose a message on the right.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-elevated px-4 py-2 text-xs font-semibold text-ink hover:border-accent/50 hover:text-accent theme-surface"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-accent/15 px-4 py-2 text-xs font-semibold text-accent hover:bg-accent hover:text-white transition-colors"
              >
                <span>Open Mail App</span>
              </a>
            </div>
          </SpotlightCard>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-line bg-surface/90 p-5 shadow-sm hover:border-accent/50 hover:shadow-panel theme-surface"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-elevated text-accent">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-ink">
                    LinkedIn
                  </div>
                  <div className="font-mono text-xs text-ink-muted">
                    /in/anuarabutook
                  </div>
                </div>
              </div>
              <span className="font-mono text-xs text-accent transition-transform duration-200 group-hover:translate-x-1">
                Connect →
              </span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-line bg-surface/90 p-5 shadow-sm hover:border-accent/50 hover:shadow-panel theme-surface"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-elevated text-ink">
                  <Github className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-ink">
                    GitHub
                  </div>
                  <div className="font-mono text-xs text-ink-muted">
                    @anuark22
                  </div>
                </div>
              </div>
              <span className="font-mono text-xs text-accent transition-transform duration-200 group-hover:translate-x-1">
                Inspect Code →
              </span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive Message Composer */}
        <motion.div variants={cascadeItemVariants} className="lg:col-span-7">
          <SpotlightCard className="p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-ink">
              Send a Direct Inquiry
            </h3>
            <p className="mt-1 text-sm text-ink-secondary">
              Select a topic and compose your message—launches your mail client or lets you copy the formatted text cleanly.
            </p>

            {/* Topic Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {TOPICS.map((topic) => {
                const active = topic === selectedTopic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`rounded-xl border px-3 py-1.5 font-mono text-xs transition-colors ${
                      active
                        ? 'border-accent bg-accent/15 font-semibold text-accent'
                        : 'border-line bg-surface-elevated text-ink-secondary hover:text-ink theme-surface'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-medium text-ink-secondary"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Your name"
                    required
                    className="w-full rounded-xl border border-line bg-surface-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 theme-surface"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-medium text-ink-secondary"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="you@company.com"
                    required
                    className="w-full rounded-xl border border-line bg-surface-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 theme-surface"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-ink-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Tell me about your .NET backend team, architecture goals, or project timeline..."
                  required
                  className="w-full resize-y rounded-xl border border-line bg-surface-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 theme-surface"
                />
              </div>

              {error && (
                <p role="alert" className="font-mono text-xs text-rose-500">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" />
                  <span>Open in Mail Client</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyFormatted}
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-elevated px-4 py-2.5 text-xs font-semibold text-ink hover:border-accent/50 theme-surface sm:text-sm"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      <span>Message Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Formatted Message</span>
                    </>
                  )}
                </button>
              </div>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                    className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs leading-relaxed text-emerald-700 dark:text-emerald-300"
                  >
                    Draft prepared for your mail app. If no email client opened automatically, click{' '}
                    <strong>Copy Formatted Message</strong> and send it directly to{' '}
                    <span className="font-mono underline">{PROFILE.email}</span>.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </SpotlightCard>
        </motion.div>
      </motion.div>
    </CascadeSection>
  );
};
