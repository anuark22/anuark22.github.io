/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        canvas: 'rgb(var(--bg-canvas-rgb) / <alpha-value>)',
        surface: 'rgb(var(--bg-surface-rgb) / <alpha-value>)',
        'surface-elevated': 'rgb(var(--bg-surface-2-rgb) / <alpha-value>)',
        ink: 'rgb(var(--text-primary-rgb) / <alpha-value>)',
        'ink-secondary': 'rgb(var(--text-secondary-rgb) / <alpha-value>)',
        'ink-muted': 'rgb(var(--text-muted-rgb) / <alpha-value>)',
        line: 'var(--border-subtle)',
        accent: 'rgb(var(--accent-primary-rgb) / <alpha-value>)',
        'accent-secondary': 'rgb(var(--accent-secondary-rgb) / <alpha-value>)',
        'accent-emerald': 'rgb(var(--accent-emerald-rgb) / <alpha-value>)',
      },
      boxShadow: {
        panel: '0 20px 50px -18px var(--shadow-color)',
        glow: '0 0 32px -6px var(--accent-glow)',
      },
    },
  },
  plugins: [],
};
