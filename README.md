<div align="center">

# Anuar Abutook — Backend Software Engineer Portfolio

**Single-page interactive cascade portfolio showcasing 4+ years of C#, .NET, ASP.NET Core, Entity Framework Core, Dapper, SQL Server, Microsoft Azure, and Docker backend engineering.**

[![Deploy to GitHub Pages](https://github.com/anuark22/anuark22.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/anuark22/anuark22.github.io/actions/workflows/deploy.yml)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat-square&logo=react&logoColor=000)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?style=flat-square&logo=typescript&logoColor=fff)
![Vite](https://img.shields.io/badge/Vite-5.4.11-646CFF?style=flat-square&logo=vite&logoColor=fff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-06B6D4?style=flat-square&logo=tailwindcss&logoColor=fff)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.15.0-0055FF?style=flat-square&logo=framer&logoColor=fff)
![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)

[Live Portfolio](https://anuark22.github.io/) · [LinkedIn](https://www.linkedin.com/in/anuarabutook/) · [GitHub](https://github.com/anuark22)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Multi-Resolution Responsive Architecture](#multi-resolution-responsive-architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Customization Guide](#customization-guide)
- [Deployment (GitHub Pages CI/CD)](#deployment-github-pages-cicd)
- [Featured Systems Highlighted](#featured-systems-highlighted)
- [Contact](#contact)
- [License](#license)

---

## Overview

This repository hosts the complete rebuild of **[anuark22.github.io](https://anuark22.github.io/)**, redesigned from scratch with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

While the original version of this site focused on early frontend work, this rebuild aligns the entire narrative, visual design, and interactive demos around **4+ years of professional backend engineering**—covering **C# / .NET**, **ASP.NET Core Web APIs**, hybrid **Entity Framework Core + Dapper** persistence, **SQL Server** (including stored procedures and query optimization), **MySQL**, **MongoDB**, **Microsoft Azure**, **Docker**, and **SignalR** real-time systems.

Designed as a **single-page cascade presentation**, every chapter flows sequentially down a vertical architectural spine so visitors, recruiters, and engineering leads can explore both production experience and live code mechanics without leaving the page.

---

## Key Features

### 1. Seven-Chapter Single-Page Cascade Flow
- **01 · Overview (`#hero`)**: Staggered entrance animation paired with an interactive **Backend Runtime Console** switching across `ApiEndpoint.cs` (ASP.NET Core 8), `DapperQuery.sql` (T-SQL Stored Procedure), and `EfCoreService.cs` (Unit of Work + SignalR broadcast).
- **02 · Engineering Philosophy (`#about`)**: Scroll-triggered animated metric counters and mouse-tracking `SpotlightCard` pillars highlighting Hybrid Data Access, Clean Layered Services, Security by Default, and Cloud & Production Ops.
- **03 · Technical Arsenal (`#stack`)**: 24 curated backend, data, cloud, security, and ecosystem technologies with category filtering powered by Framer Motion `AnimatePresence` and shared `layoutId` spring indicators.
- **04 · Request Cascade (`#architecture`)**: Self-advancing 6-stage ASP.NET Core request lifecycle showcase (`Ingress & Compression` → `JWT & Exception Middleware` → `Controllers & SignalR Hubs` → `Scoped Domain Services` → `Hybrid EF Core + Dapper` → `SQL Server & Telemetry`) that cycles automatically in view and pauses on hover or click for sticky C# code inspection.
- **05 · Career & Credentials (`#experience`)**: Scroll-linked timeline spine (`useScroll` + `useTransform`) presenting remote engineering experience (**Alutel Mobility**, **Alianza Capitales**, **Independent / Freelance**), **Computer Science Engineering** education, verifiable **EF SET B2** certification, and languages.
- **06 · Selected Work (`#projects`)**: Flagship architectural case study (`MangaProjectApi`), 2×2 project grid (`Yuplon Backend Platform`, `CobSoft LMS`, `Manga Site Client`, and an interactive **EF Core + Dapper Hybrid Pattern** modal), plus multi-layer system flow diagramming.
- **07 · Connect (`#contact`)**: Streamlined direct-channel contact hub with one-click email copying (primary and alternate), direct `mailto:` launch, and matched LinkedIn & GitHub profile cards.

### 2. Persistent Side CascadeRail & Navigation
- Floating translucent `Navbar` with animated active-section pill (`layoutId`), mobile navigation drawer, and top scroll-progress bar (`ScrollProgress`).
- Right-edge `CascadeRail` on `2xl` viewports (`>= 1536px`) displaying all 7 chapters simultaneously with three distinct visual states: **Visited**, **Active** (accent halo ring), and **Unvisited** (subdued neutral tone that highlights on hover).

### 3. Dynamic Dark & Light Theme Engine
- Supports **Obsidian Dark** (`#070B14` canvas) and **Blueprint Light** (`#F8FAFC` canvas) with animated Sun/Moon switching and `localStorage` persistence (`portfolio-theme`).
- Pre-paint inline script in `index.html` applies the saved theme before React mounts to eliminate theme flashing on reload.
- Semantic RGB channel variables (`--*-rgb`) power native Tailwind `<alpha-value>` opacity modifiers uniformly across both themes, while syntax-highlighted code consoles retain dark surfaces with scoped `.code-scrollbar` styling.

### 4. Accessibility & Reduced Motion Care
- Wrapped globally in `<MotionConfig reducedMotion="user">` so users with `prefers-reduced-motion` get clean state transitions without aggressive animations.
- Semantic `<header>`, `<main>`, `<section>`, `<aside>`, and `<footer>` landmarks, keyboard-accessible tabs, `Escape`-dismissible dialogs (`role="dialog"` / `aria-modal="true"`), and `aria-current="location"` indicators.

---

## Multi-Resolution Responsive Architecture

Layout proportions and typography scale cleanly across handheld devices, standard laptops, desktop monitors, and ultra-high-DPI displays:

| Viewport Tier | Width Breakpoint | Root `font-size` (`1rem`) | Layout Behavior |
| :--- | :--- | :--- | :--- |
| **Mobile** | `360px – 639px` | `16px` | Single-column cascade stack, mobile drawer navigation, `overflow-x: clip` |
| **720p HD** | `1280 × 720` | `16px` | Compact Hero spacing fitting headline, CTAs, and code console above the fold |
| **1080p FHD** | `1920 × 1080` | `16px` | 12-column split grids, sticky pipeline/journey sidebars, `CascadeRail` enabled at `>= 1536px` |
| **1440p QHD** | `>= 2200px` (`2560 × 1440`) | `18.5px` | Proportional root `rem` uplift keeping typography and cards balanced |
| **4K UHD** | `>= 3200px` (`3840 × 2160`) | `22px` | Full ultra-HD `rem` scaling inside `.layout-container` (`max-width: min(92vw, 84rem)`) |

> **Engineering Note:** `overflow-x: clip` is used instead of `overflow-x: hidden` on `html` and `body` so `position: sticky` columns in the Pipeline and Journey chapters function reliably without introducing horizontal scrollbars.

---

## Tech Stack

| Category | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **UI Library** | React | `18.3.1` | Component-driven SPA UI |
| **Language** | TypeScript | `5.6.3` | Strict static typing (`strict: true`) |
| **Build Tool** | Vite | `5.4.11` | Fast HMR dev server & optimized production bundling |
| **Styling** | Tailwind CSS | `3.4.17` | Utility-first layout + CSS variable theme tokens |
| **Animation** | Framer Motion | `11.15.0` | Scroll cascades, `layoutId` shared transitions, modal & drawer motion |
| **Icons** | Lucide React | `0.468.0` | Crisp consistent vector icons |
| **CI/CD** | GitHub Actions | `v4` | Automated build and deployment to GitHub Pages |

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Automated GitHub Pages build & deploy workflow
├── public/
│   └── favicon.svg                     # Custom SVG {A} geometric monogram icon
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AmbientBackground.tsx   # Blueprint grid & subtle ambient gradient layers
│   │   │   ├── CascadeRail.tsx         # Floating 2xl side chapter tracker (visited/active/unvisited)
│   │   │   ├── Footer.tsx              # Minimal footer with social links & Back-to-Top
│   │   │   ├── Navbar.tsx              # Floating header, active nav pill, theme switcher & mobile drawer
│   │   │   └── ScrollProgress.tsx      # Top viewport scroll-progress bar
│   │   ├── motion/
│   │   │   └── CascadePrimitives.tsx   # CascadeSection, SpotlightCard, AnimatedCounter & variants
│   │   ├── sections/
│   │   │   ├── AboutCascadeSection.tsx # Chapter 02: Metrics & backend philosophy pillars
│   │   │   ├── ArchitectureSection.tsx # Chapter 04: Interactive 6-stage ASP.NET Core pipeline
│   │   │   ├── ContactSection.tsx      # Chapter 07: Direct email copy & matched social cards
│   │   │   ├── HeroSection.tsx         # Chapter 01: Hero narrative & interactive code console
│   │   │   ├── JourneySection.tsx      # Chapter 05: Scroll-linked timeline, education, cert & languages
│   │   │   ├── ProjectsSection.tsx     # Chapter 06: MangaProjectApi flagship, 2x2 grid & blueprint modal
│   │   │   └── TechStackSection.tsx    # Chapter 03: Filterable 24-skill backend arsenal
│   │   └── ui/
│   │       └── CodeBlock.tsx           # Syntax-highlighted C# & T-SQL renderer with dark scrollbar
│   ├── data/
│   │   └── portfolioData.ts            # Single source of truth for copy, skills, pipeline, roles & projects
│   ├── hooks/
│   │   ├── useActiveSection.ts         # IntersectionObserver + scroll-bottom section tracker
│   │   └── useTheme.ts                 # Dark/Light state & localStorage synchronization
│   ├── App.tsx                         # Root layout composition & MotionConfig wrapper
│   ├── index.css                       # Theme CSS variables, RGB alpha tokens & responsive rem scaling
│   └── main.tsx                        # React 18 root mount
├── .gitignore
├── index.html                          # Pre-paint theme script, Google Fonts & SEO meta tags
├── LICENSE                             # MIT License
├── package.json
├── package-lock.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts                      # Configured with base: './' for root GitHub Pages
```

---

## Getting Started

### Prerequisites

- **Node.js**: `>= 18.12.1` (GitHub Actions CI uses **Node 20**)
- **npm**: `>= 8.19.2`

### Installation & Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/anuark22/anuark22.github.io.git
   cd anuark22.github.io
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite development server with Hot Module Replacement |
| `npm run typecheck` | Runs strict TypeScript type-checking (`tsc --noEmit`) |
| `npm run build` | Type-checks and builds production bundle into `dist/` |
| `npm run preview` | Serves the compiled `dist/` directory locally for production verification |

---

## Customization Guide

All portfolio data is intentionally centralized so content updates require zero component refactoring:

- **Profile, Experience, Skills, Pipeline & Projects:** Edit [`src/data/portfolioData.ts`](src/data/portfolioData.ts).
- **Theme Colors & Multi-Resolution Root Scaling:** Update the CSS variables and media queries in [`src/index.css`](src/index.css) and semantic color mappings in [`tailwind.config.js`](tailwind.config.js).
- **Animation Timing & Cascade Curves:** Adjust `EASE_OUT_EXPO`, stagger timings, or viewport thresholds in [`src/components/motion/CascadePrimitives.tsx`](src/components/motion/CascadePrimitives.tsx).

---

## Deployment (GitHub Pages CI/CD)

Deployment is automated via **[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)** on every push to `main`:

1. Checks out the repository and sets up **Node.js 20** with npm caching.
2. Runs `npm ci` and `npm run build` (`tsc --noEmit && vite build`).
3. Uploads `dist/` via `actions/upload-pages-artifact@v3`.
4. Publishes live to `https://anuark22.github.io/` via `actions/deploy-pages@v4`.

### One-Time Repository Setting

In GitHub, navigate to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.

---

## Featured Systems Highlighted

- **[MangaProjectApi](https://github.com/anuark22/MangaProjectApi)** — Multi-layer **.NET 8 / ASP.NET Core** Web API featuring 18+ REST controllers, 22+ interface-backed scoped services, **Dapper + SQL Server** (20+ tables & stored procedures), **SignalR** WebSocket hubs (`LiveChatHub`) with JWT query-string handshakes, custom `JwtMiddleware`, `BCrypt`, `SkiaSharp` WebP processing, Brotli compression, Sentry profiling, and NLog.
- **[Manga Site](https://github.com/anuark22/manga-site)** — React + Vite + `@microsoft/signalr` companion frontend client consuming `MangaProjectApi`.
- **Yuplon Backend Platform** *(Commercial Production @ Alianza Capitales)* — Backend built from scratch using C#/.NET, **Dapper** micro-ORM, **SQL Server**, and **Stored Procedures** for performance and security.
- **CobSoft LMS** *(Commercial Production)* — Learning Management System for telecom vendors engineered with **C#**, **Entity Framework**, RESTful APIs, dynamic forms, and automated workflows.

---

## Contact

- **Portfolio:** [https://anuark22.github.io/](https://anuark22.github.io/)
- **LinkedIn:** [linkedin.com/in/anuarabutook](https://www.linkedin.com/in/anuarabutook/)
- **GitHub:** [github.com/anuark22](https://github.com/anuark22)
- **Email:** `anuarabutook@gmail.com` · `awalid@hotmail.es`

---

## License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for full details.
