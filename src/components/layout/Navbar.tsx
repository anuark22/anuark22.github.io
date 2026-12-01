import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_CHAPTERS, PROFILE } from '../../data/portfolioData';
import type { ThemeMode } from '../../hooks/useTheme';
import { EASE_OUT_EXPO } from '../motion/CascadePrimitives';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const HEADER_CHAPTERS = NAV_CHAPTERS.filter(
  (c) => c.id !== 'hero' && c.id !== 'contact'
);

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  theme,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <div className="layout-container">
        <nav
          aria-label="Primary navigation"
          className="glass-panel flex items-center justify-between rounded-2xl px-3.5 py-2.5 shadow-panel sm:px-5"
        >
          {/* Brand Monogram */}
          <a
            href="#hero"
            onClick={handleNavClick}
            className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-glow transition-transform duration-300 group-hover:scale-105">
              <svg
                viewBox="0 0 32 32"
                className="h-5 w-5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8.5 8C6.8 8 6 8.8 6 10.5V14C6 15.1 5.2 15.8 4 16C5.2 16.2 6 16.9 6 18V21.5C6 23.2 6.8 24 8.5 24"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M23.5 8C25.2 8 26 8.8 26 10.5V14C26 15.1 26.8 15.8 28 16C26.8 16.2 26 16.9 26 18V21.5C26 23.2 25.2 24 23.5 24"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 22L16 10L20 22M13.5 18H18.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-tight text-ink sm:text-base">
                {PROFILE.name}
              </span>
              <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                C# / .NET Backend
              </span>
            </div>
          </a>

          {/* Desktop Center Nav */}
          <ul className="hidden items-center gap-1 lg:flex">
            {HEADER_CHAPTERS.map((chapter) => {
              const isActive = activeSection === chapter.id;
              return (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    className={`relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-200 xl:text-sm ${
                      isActive
                        ? 'text-ink'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-accent/30 bg-accent/15"
                      />
                    )}
                    <span className="font-mono text-[11px] text-accent/80">
                      {chapter.number}
                    </span>
                    <span>{chapter.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-elevated/70 text-ink-secondary hover:border-accent/40 hover:text-ink sm:inline-flex theme-surface"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-elevated/70 text-ink-secondary hover:border-accent/40 hover:text-ink sm:inline-flex theme-surface"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-elevated/80 text-ink hover:border-accent/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent theme-surface"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ opacity: 0, rotate: -65, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 65, scale: 0.6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  >
                    <Sun className="h-4 w-4 text-amber-400" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ opacity: 0, rotate: 65, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -65, scale: 0.6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  >
                    <Moon className="h-4 w-4 text-indigo-600" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white shadow-glow transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:inline-flex xl:text-sm"
            >
              <span>Contact</span>
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-elevated/80 text-ink lg:hidden theme-surface"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="glass-panel mt-2 rounded-2xl p-4 shadow-panel lg:hidden"
            >
              <div className="grid grid-cols-1 gap-1.5">
                {NAV_CHAPTERS.map((chapter) => {
                  const isActive = activeSection === chapter.id;
                  return (
                    <a
                      key={chapter.id}
                      href={`#${chapter.id}`}
                      onClick={handleNavClick}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-accent/35 bg-accent/15 text-ink'
                          : 'text-ink-secondary hover:bg-surface-elevated hover:text-ink'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-accent">
                          {chapter.number}
                        </span>
                        <span>{chapter.label}</span>
                      </span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      )}
                    </a>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-elevated px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                </div>
                <a
                  href="#contact"
                  onClick={handleNavClick}
                  className="rounded-lg bg-accent px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  Get in Touch
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
