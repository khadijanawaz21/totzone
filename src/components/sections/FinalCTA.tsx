import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Dot } from '@/components/ui/Dot';

export function FinalCTA() {
  return (
    <section id="cta" className="py-28 md:py-40 relative overflow-hidden">
      {/* Decorative scatter, restrained */}
      <Dot tone="sky" size={12} className="absolute top-16 left-[8%] hidden md:block" />
      <Dot tone="ink" size={6} className="absolute bottom-24 right-[14%] hidden md:block" />
      <Dot tone="sky" size={9} className="absolute top-1/3 right-[22%]" />

      <div className="container-warm">
        <div className="max-w-4xl">
          <span className="eyebrow">Ready when you are</span>

          <h2
            className="mt-5 font-display font-medium leading-[0.96] text-[clamp(2.5rem,8vw+1rem,7rem)] text-ink"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 70' }}
          >
            Pick a side<span className="text-sky">.</span>{' '}
            <span className="italic">Or don't.</span>
          </h2>

          <p className="mt-6 max-w-xl text-[16px] md:text-[17px] leading-[1.65] text-ink/85">
            Most people pick both. Free to join, free to list. The door's open
            for the parent looking for a chemistry tutor and the engineer who
            has been wanting to teach guitar for years.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="#" variant="primary" size="lg">
              Start as a learner
              <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </Button>
            <Button href="#" variant="secondary" size="lg">
              Start as a tutor
            </Button>
          </div>

          <p className="mt-8 text-[12px] font-bold uppercase tracking-[0.16em] text-slate inline-flex items-center gap-2">
            <Dot size={4} tone="ink" />
            No credit card. No catch. No App Store.
          </p>
        </div>
      </div>
    </section>
  );
}
