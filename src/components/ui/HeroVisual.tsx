'use client';

import { motion } from 'framer-motion';

// Asymmetric kit of shapes. Not centered, not symmetric, not "two perfect
// circles". Mixed sizes and rotations, scribbles, scattered marks. Reads as a
// page of sticker doodles rather than a corporate illustration.
export function HeroVisual() {
  return (
    <div className="relative w-full aspect-square max-w-[560px] mx-auto select-none">
      {/* Big irregular ink blob, rotated, off-centre */}
      <motion.div
        initial={{ opacity: 0, y: 14, rotate: -8 }}
        animate={{ opacity: 1, y: 0, rotate: -6 }}
        transition={{ duration: 0.7, ease: [0.32, 0.72, 0.24, 1] }}
        className="absolute top-[8%] left-[4%] w-[62%] h-[62%]"
      >
        <svg viewBox="0 0 300 300" className="w-full h-full">
          <path
            d="M 56 78 C 30 32, 130 -8, 210 24 C 295 60, 290 200, 240 248 C 188 296, 60 290, 32 220 C 8 158, 18 122, 56 78 Z"
            fill="#384959"
          />
          <text
            x="150" y="160"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontWeight="500"
            fontSize="72"
            fill="#BDDDFC"
            fontStyle="italic"
          >
            tot.
          </text>
        </svg>
      </motion.div>

      {/* Bright sky disc, partial overlap */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.18, ease: [0.32, 0.72, 0.24, 1] }}
        className="absolute top-[2%] right-[6%] w-[42%] h-[42%] rounded-full bg-sky"
      />

      {/* Small slate ring */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, delay: 0.45 }}
        className="absolute bottom-[14%] right-[12%] w-[18%] h-[18%] rounded-full border-[6px] border-slate"
      />

      {/* Hand-drawn squiggle scribble */}
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewBox="0 0 200 60"
        className="absolute bottom-[34%] right-[2%] w-[40%] h-auto"
      >
        <motion.path
          d="M 4 30 C 30 6, 50 54, 80 30 S 130 6, 160 30 S 196 54, 196 30"
          stroke="#384959"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.32, 0.72, 0.24, 1] }}
        />
      </motion.svg>

      {/* Rotated sticky-tag note */}
      <motion.div
        initial={{ opacity: 0, y: 16, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="absolute bottom-[6%] left-[10%] bg-card border border-line/60 px-3.5 py-2 rounded-md shadow-[1px_2px_0_#384959]"
      >
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink whitespace-nowrap">
          47 subjects
        </span>
      </motion.div>

      {/* Star burst, bright sky */}
      <motion.svg
        initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.55, delay: 0.55 }}
        viewBox="0 0 100 100"
        className="absolute top-[36%] left-[34%] w-[14%] h-[14%]"
      >
        <path
          d="M 50 5 L 58 38 L 95 42 L 64 60 L 78 95 L 50 74 L 22 95 L 36 60 L 5 42 L 42 38 Z"
          fill="#88BDF2"
          stroke="#384959"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* A scattering of small ink dots, unevenly placed */}
      <motion.span
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
        className="absolute top-[58%] left-[18%] w-2 h-2 rounded-full bg-ink"
      />
      <motion.span
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}
        className="absolute top-[24%] left-[78%] w-3 h-3 rounded-full bg-ink"
      />
      <motion.span
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
        className="absolute top-[88%] right-[28%] w-2.5 h-2.5 rounded-full bg-sky"
      />

      {/* Hand-drawn arrow pointing into the blob */}
      <motion.svg
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 0.8, x: 0 }}
        transition={{ duration: 0.6, delay: 0.75 }}
        viewBox="0 0 120 60"
        className="absolute top-[46%] right-[22%] w-[16%] h-auto rotate-[15deg]"
      >
        <path
          d="M 6 30 Q 60 10, 105 28"
          stroke="#384959"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 92 18 L 108 28 L 92 38"
          stroke="#384959"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    </div>
  );
}
