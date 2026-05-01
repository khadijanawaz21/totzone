'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { learnSteps, teachSteps, type Step } from '@/lib/data';

type Mode = 'learn' | 'teach';

export function HowItWorks() {
  const [mode, setMode] = useState<Mode>('learn');
  const steps: Step[] = mode === 'learn' ? learnSteps : teachSteps;

  return (
    <section id="how" className="py-24 md:py-32">
      <div className="container-warm">
        <div className="md:flex md:items-end md:justify-between md:gap-10">
          <div className="max-w-2xl">
            <span className="eyebrow">How it works</span>
            <h2
              className="mt-4 font-display font-medium text-h1 md:text-display text-ink"
              style={{ fontVariationSettings: '"opsz" 144' }}
            >
              Three steps. <span className="italic">Either side</span> of the screen.
            </h2>
          </div>

          {/* Pill tabs, restyled */}
          <div
            role="tablist"
            aria-label="View steps for learners or tutors"
            className="mt-8 md:mt-0 inline-flex items-center gap-1 p-1 rounded-full bg-card border border-line/50"
          >
            {[
              { value: 'learn' as const, label: 'I want to learn' },
              { value: 'teach' as const, label: 'I want to teach' },
            ].map(({ value, label }) => {
              const active = mode === value;
              return (
                <button
                  key={value}
                  role="tab"
                  aria-selected={active}
                  aria-controls={`panel-${value}`}
                  id={`tab-${value}`}
                  onClick={() => setMode(value)}
                  className={`relative px-5 py-2.5 rounded-full text-[13px] font-bold transition-colors duration-200 min-h-[44px] ${
                    active ? 'text-paper' : 'text-ink/70 hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="how-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                    />
                  )}
                  <span className="relative">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`panel-${mode}`}
          role="tabpanel"
          aria-labelledby={`tab-${mode}`}
          className="mt-14 md:mt-20"
        >
          <AnimatePresence mode="wait">
            <motion.ol
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0.24, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-y-16 md:gap-x-12 md:gap-y-12"
            >
              {steps.map((step, i) => (
                <li key={step.number} className="relative">
                  {/* Massive numeral, dominates the layout */}
                  <span
                    className="block font-display italic font-medium text-[140px] md:text-[180px] leading-[0.85] text-ink/12 select-none"
                    style={{ fontVariationSettings: '"opsz" 144' }}
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>

                  <div className="mt-[-3.2rem] md:mt-[-4rem] relative">
                    <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-sky text-ink text-[13px] font-bold">
                      {step.number}
                    </span>
                    <h3
                      className="mt-5 font-display font-medium text-[28px] leading-[1.15] text-ink"
                      style={{ fontVariationSettings: '"opsz" 144' }}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-ink/80 max-w-sm">
                      {step.body}
                    </p>
                  </div>

                  {/* Connector line between cards on desktop */}
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute top-12 right-[-2.5rem] w-12 h-px bg-line/60"
                    />
                  )}
                </li>
              ))}
            </motion.ol>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
