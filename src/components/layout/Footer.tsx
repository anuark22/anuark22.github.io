import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-line bg-surface/65 py-10 backdrop-blur-md theme-surface">
      <div className="layout-container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 font-display text-sm font-bold text-white shadow-glow">
            {PROFILE.shortLogo}
          </span>
          <div>
            <div className="font-display text-sm font-bold text-ink">
              {PROFILE.name}
            </div>
            <div className="font-mono text-xs text-ink-muted">
              C# · .NET · Entity Framework Core · Dapper · SQL Server
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-elevated text-ink-secondary hover:border-accent/50 hover:text-ink theme-surface"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-elevated text-ink-secondary hover:border-accent/50 hover:text-ink theme-surface"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-elevated text-ink-secondary hover:border-accent/50 hover:text-ink theme-surface"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-1 inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-elevated px-3 py-2 font-mono text-xs text-ink hover:border-accent/50 hover:text-accent theme-surface"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
