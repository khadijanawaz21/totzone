'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dot } from '@/components/ui/Dot';
import { learnSteps, teachSteps, type Step } from '@/lib/data';

type Mode = 'learn' | 'teach';

export function HowItWorks() {
  const [mode, setMode] = useState<Mode>('learn');
  const steps: Step[] = mode === 'learn' ? learnSteps : teachSteps;

  return (
    <section id="how" className="py-20 md:py-28">
      <div className="container-warm">
        <div className="max-w-2xl">
          <span className="eyebrow">How it works</span>
          <h2
            className="mt-4 font-display font-medium text-h1 text-brown"
            style={{ fontVariationSettings: '"opsz" 144' }}
          >
            Three steps. <span className="italic">Either side</span> of the screen.
          </h2>
        </div>

        {/* Pill tabs */}
        <div
          role="tablist"
          aria-label="View steps for learners or tutors"
          className="mt-8 inline-flex items-center gap-1 p-1 rounded-full border border-border bg-cream"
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
                className={`relative px-5 py-2.5 rounded-full text-[13px] font-semibold transition-colors duration-200 min-h-[44px] ${
                  active ? 'text-cream' : 'text-brown/75 hover:text-terracotta'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="how-pill"
                    className="absolute inset-0 rounded-full bg-terracotta"
                    transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                  />
                )}
                <span className="relative">{label}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`panel-${mode}`}
          role="tabpanel"
          aria-labelledby={`tab-${mode}`}
          className="mt-12 md:mt-16"
        >
          <AnimatePresence mode="wait">
            <motion.ol
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35, ease: [0.32, 0.72, 0.24, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-y-12 md:gap-x-10"
            >
              {steps.map((step, i) => (
                <li key={step.number} className="relative">
                  <div className="flex items-baseline gap-3">
                    <span
                      className="font-display text-[44px] leading-none text-terracotta"
                      style={{ fontVariationSettings: '"opsz" 144' }}
                    >
                      {step.number}
                    </span>
                    <Dot size={10} />
                  </div>
                  <h3
                    className="mt-5 font-display font-medium text-[26px] leading-[1.2] text-brown"
                    style={{ fontVariationSettings: '"opsz" 144' }}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-brown/75 max-w-sm">
                    {step.body}
                  </p>
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute top-7 right-[-2.5rem] w-12 h-px bg-border"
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
