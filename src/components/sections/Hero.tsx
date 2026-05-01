'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { HeroVisual } from '@/components/ui/HeroVisual';
import { Dot } from '@/components/ui/Dot';

const stagger = {
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.32, 0.72, 0.24, 1] } },
};

export function Hero() {
  return (
    <section className="relative pt-[88px] md:pt-[112px] pb-12 md:pb-20 overflow-hidden">
      <div className="container-warm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Editorial text block, intentionally off-balance */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="md:col-span-7 md:pr-2 relative"
          >
            <motion.div variants={item} className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-line/50">
                <Dot size={6} />
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                  Pakistan / India / Bangladesh
                </span>
              </span>
            </motion.div>

            {/* Three-line stacked headline. Each line behaves differently. */}
            <h1
              className="mt-6 font-display font-medium text-ink"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 60' }}
            >
              <motion.span
                variants={item}
                className="block text-[clamp(2.5rem,7vw+1rem,5.5rem)] leading-[0.95] tracking-tight"
              >
                teach a thing<span className="text-sky">.</span>
              </motion.span>
              <motion.span
                variants={item}
                className="block italic text-[clamp(2.5rem,7vw+1rem,5.5rem)] leading-[0.95] tracking-tight pl-[0.6em]"
              >
                learn a thing<span className="text-sky">.</span>
              </motion.span>
              <motion.span
                variants={item}
                className="block text-[clamp(1.75rem,4vw+1rem,3rem)] leading-[1.1] tracking-tight mt-3 text-ink-soft"
              >
                both, on one login.
              </motion.span>
            </h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-[36rem] text-[16px] md:text-[17px] leading-[1.65] text-ink/85"
            >
              tot.zone is what the Facebook group was always trying to be.
              Simpler. Safer. Fairer. Built for the people already swapping
              tutors over WhatsApp.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="#learn" variant="primary" size="lg">
                I want to learn
              </Button>
              <Button href="#teach" variant="secondary" size="lg">
                I want to teach
              </Button>
            </motion.div>

            {/* Stat row, treated like editorial credits */}
            <motion.dl
              variants={item}
              className="mt-12 grid grid-cols-3 max-w-md gap-x-3"
            >
              {[
                { n: '2,400+', l: 'tutors' },
                { n: '47', l: 'subjects' },
                { n: '11', l: 'cities' },
              ].map(({ n, l }) => (
                <div key={l} className="border-l-2 border-ink/15 pl-3">
                  <dt
                    className="font-display text-[26px] md:text-[30px] leading-none text-ink"
                    style={{ fontVariationSettings: '"opsz" 96' }}
                  >
                    {n}
                  </dt>
                  <dd className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-slate">
                    {l}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.32, 0.72, 0.24, 1] }}
            className="md:col-span-5 md:translate-y-6"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>

      {/* Floating annotation, rotated, page-margin style */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="hidden lg:block absolute right-6 top-[42%] -rotate-90 origin-right text-[11px] font-bold uppercase tracking-[0.18em] text-slate"
      >
        scroll, you'll see
      </motion.div>
    </section>
  );
}
