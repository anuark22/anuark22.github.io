import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from 'framer-motion';

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const cascadeContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const cascadeItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 26,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.62,
      ease: EASE_OUT_EXPO,
    },
  },
};

export const CASCADE_VIEWPORT = {
  once: true,
  amount: 0.1,
  margin: '0px 0px -40px 0px',
} as const;

interface CascadeSectionProps {
  id: string;
  chapterNumber: string;
  chapterLabel: string;
  title: string;
  subtitle?: string;
  className?: string;
  showSpineTop?: boolean;
  children: React.ReactNode;
}

export const CascadeSection: React.FC<CascadeSectionProps> = ({
  id,
  chapterNumber,
  chapterLabel,
  title,
  subtitle,
  className = '',
  showSpineTop = true,
  children,
}) => {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative scroll-mt-24 py-16 sm:py-20 lg:py-24 ${className}`}
    >
      <div className="layout-container relative">
        {showSpineTop && (
          <div
            aria-hidden="true"
            className="mb-8 flex items-center gap-3 sm:mb-10"
          >
            <div className="h-8 w-px bg-gradient-to-b from-transparent via-accent/60 to-accent" />
            <span className="h-2 w-2 rounded-full bg-accent shadow-glow" />
            <div className="h-px flex-1 bg-gradient-to-r from-accent/40 via-line to-transparent" />
          </div>
        )}

        <motion.div
          variants={cascadeContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={CASCADE_VIEWPORT}
          className="mb-10 sm:mb-12"
        >
          <motion.div
            variants={cascadeItemVariants}
            className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-xs font-medium tracking-wide text-ink-secondary backdrop-blur-md theme-surface"
          >
            <span className="font-mono font-semibold text-accent">{chapterNumber}</span>
            <span className="h-3 w-px bg-line" />
            <span className="uppercase tracking-[0.14em]">{chapterLabel}</span>
          </motion.div>

          <motion.h2
            id={`${id}-heading`}
            variants={cascadeItemVariants}
            className="font-display text-[clamp(1.85rem,3vw,3rem)] font-bold tracking-tight text-ink leading-[1.12]"
          >
            {title}
          </motion.h2>

          {subtitle && (
            <motion.p
              variants={cascadeItemVariants}
              className="mt-3 max-w-2xl text-[clamp(0.98rem,1.1vw,1.15rem)] leading-relaxed text-ink-secondary"
            >
              {subtitle}
            </motion.p>
          )}
        </motion.div>

        {children}
      </div>
    </section>
  );
};

interface SpotlightCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onMouseMove,
  ...rest
}) => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
    onMouseMove?.(e);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className={`spotlight-card rounded-2xl border border-line bg-surface/90 p-6 shadow-sm hover:border-accent/45 hover:shadow-panel theme-surface ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  suffix = '',
  prefix = '',
  durationMs = 1100,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(shouldReduceMotion ? value : 0);

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, durationMs, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};
