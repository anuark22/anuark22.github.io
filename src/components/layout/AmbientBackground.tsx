import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const AmbientBackground: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Architectural blueprint coordinate grid */}
      <div className="bg-blueprint-grid absolute inset-0 opacity-80" />

      {/* Top atmospheric glow */}
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 32, -20, 0],
                y: [0, 20, -14, 0],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-sky-500/15 blur-[120px] dark:bg-sky-400/15"
      />

      {/* Secondary indigo glow */}
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, -28, 18, 0],
                y: [0, -22, 16, 0],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute right-[-6rem] top-[24%] h-[26rem] w-[26rem] rounded-full bg-indigo-500/10 blur-[120px] dark:bg-indigo-500/15"
      />

      {/* Emerald subtle lower accent */}
      <div className="absolute bottom-[-8rem] left-[22%] h-[24rem] w-[24rem] rounded-full bg-emerald-500/10 blur-[130px] dark:bg-emerald-400/10" />
    </div>
  );
};
