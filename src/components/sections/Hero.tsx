'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { HeroVisual } from '@/components/ui/HeroVisual';
import { Dot } from '@/components/ui/Dot';

const stagger = {
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.32, 0.72, 0.24, 1] } },
};

export function Hero() {
  return (
    <section className="relative pt-[88px] md:pt-[104px] pb-12 md:pb-24 overflow-hidden">
      <div className="container-warm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          {/* Text — slightly offset, asymmetric */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="md:col-span-7 md:pr-6"
          >
            <motion.div variants={item} className="flex items-center gap-2 mb-5">
              <Dot size={6} />
              <span className="eyebrow">Pakistan · India · Bangladesh</span>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-display font-medium text-display text-brown"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 50' }}
            >
              In the zone — <br className="hidden sm:block" />
              <span className="italic font-display font-medium">teach</span> and be{' '}
              <span className="italic font-display font-medium">taught</span>
              <span className="text-amber">.</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-[34rem] text-[16px] md:text-[17px] leading-[1.7] text-brown/80"
            >
              The trusted, people-first platform for tutors and students across
              the subcontinent. One profile. Two modes. Teach what you know.
              Learn what you don't.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#learn" variant="primary" size="lg">
                Start learning
              </Button>
              <Button href="#teach" variant="secondary" size="lg">
                Become a tutor
              </Button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-brown/65"
            >
              <span className="inline-flex items-center gap-2">
                <Dot size={5} tone="amber-light" />
                Free to join
              </span>
              <span className="inline-flex items-center gap-2">
                <Dot size={5} tone="amber-light" />
                ID verified tutors
              </span>
              <span className="inline-flex items-center gap-2">
                <Dot size={5} tone="amber-light" />
                Sessions held safely
              </span>
            </motion.div>
          </motion.div>

          {/* Visual — slightly larger and shifted */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.32, 0.72, 0.24, 1] }}
            className="md:col-span-5 md:translate-y-2"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>

      {/* Decorative dots floating in the negative space */}
      <Dot size={10} className="absolute top-[28%] left-[6%] hidden md:block" />
      <Dot size={6} tone="amber-light" className="absolute bottom-[12%] left-[42%] hidden md:block" />
    </section>
  );
}
