'use client';

import { motion } from 'framer-motion';

// Two circles meeting — the dot motif as visual centrepiece. The composition
// nods to the brand truth: every dot is a meeting point between two people.
// Built in SVG so it scales, costs nothing to load, and never looks like a
// missing-image placeholder.
export function HeroVisual() {
  return (
    <div className="relative w-full aspect-[5/6] md:aspect-[4/5] max-w-[520px] mx-auto">
      <svg
        viewBox="0 0 500 600"
        className="absolute inset-0 w-full h-full"
        role="img"
        aria-label="Two circles meeting — the moment a teacher and a student connect."
      >
        <defs>
          <pattern id="grain" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.4" fill="#3D1A08" opacity="0.05" />
          </pattern>
        </defs>

        {/* Soft blush backdrop, organic blob */}
        <motion.path
          d="M 70 220 C 30 120, 180 30, 290 60 C 400 90, 470 200, 450 330 C 430 460, 290 560, 180 530 C 70 500, -10 400, 70 220 Z"
          fill="#F5C4B3"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.32, 0.72, 0.24, 1] }}
        />

        {/* Subtle terracotta crescent */}
        <motion.path
          d="M 380 130 C 470 180, 480 320, 410 420 C 360 320, 360 220, 380 130 Z"
          fill="#F0997B"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 0.65, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.32, 0.72, 0.24, 1] }}
        />

        {/* Grain overlay */}
        <rect width="500" height="600" fill="url(#grain)" />

        {/* The two circles meeting — student + tutor */}
        <motion.circle
          cx="180"
          cy="290"
          r="120"
          fill="#EF9F27"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.32, 0.72, 0.24, 1] }}
        />
        <motion.circle
          cx="320"
          cy="290"
          r="120"
          fill="#D85A30"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.32, 0.72, 0.24, 1] }}
        />

        {/* The meeting point — tiny amber dot in the intersection */}
        <motion.circle
          cx="250"
          cy="290"
          r="14"
          fill="#FAC775"
          stroke="#3D1A08"
          strokeWidth="1.5"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.65, ease: [0.32, 0.72, 0.24, 1] }}
        />

        {/* Hand-drawn line gesture, suggesting the connection */}
        <motion.path
          d="M 110 460 Q 250 420, 390 470"
          stroke="#3D1A08"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.32, 0.72, 0.24, 1] }}
        />

        {/* Floating little dots — the motif as language */}
        <motion.circle
          cx="80" cy="120" r="6" fill="#EF9F27"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.8 }}
        />
        <motion.circle
          cx="430" cy="100" r="4" fill="#D85A30"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.9 }}
        />
        <motion.circle
          cx="60" cy="500" r="5" fill="#FAC775"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.0 }}
        />
        <motion.circle
          cx="450" cy="540" r="7" fill="#EF9F27"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.05 }}
        />
      </svg>
    </div>
  );
}
