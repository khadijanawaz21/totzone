import { Dot } from '@/components/ui/Dot';

// Magazine pull-quote treatment. The Facebook-group truth gets a frame.
export function WhySection() {
  return (
    <section
      id="why"
      className="relative bg-paper-deep py-28 md:py-40 overflow-hidden"
    >
      <Dot tone="ink" size={10} className="absolute top-16 left-8 md:left-20" />
      <Dot tone="sky" size={8} className="absolute bottom-20 right-12 md:right-32" />
      <Dot tone="ink" size={6} className="absolute top-1/2 right-[8%] hidden md:block" />

      <div className="container-warm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-2 md:pt-3">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-ink md:rotate-[-90deg] md:origin-top-left md:translate-y-32">
              Why we exist
            </span>
          </div>

          <div className="md:col-span-10 max-w-4xl">
            <h2
              className="font-display font-medium text-ink leading-[0.98] text-[clamp(2.25rem,6vw+1rem,5.5rem)]"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 70' }}
            >
              People are still posting in
              {' '}
              <span className="italic relative inline-block">
                Facebook groups
              </span>
              {' '}
              to find tutors
              <span className="text-sky">.</span>
            </h2>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
              <p className="text-[16px] md:text-[18px] leading-[1.7] text-ink/85">
                Not because better options don't exist. They do. They're just
                too complicated, too expensive, too western, or too exclusive
                to feel like they were ever made for these people.
              </p>
              <p className="text-[16px] md:text-[18px] leading-[1.7] text-ink/85">
                tot.zone is what the Facebook group was always trying to be.
                Simpler. Safer. Fairer. Built for this world, not adapted for
                it.
              </p>
            </div>

            {/* Editorial sign-off line */}
            <p className="mt-14 inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.18em] text-slate">
              <span className="block w-12 h-px bg-ink" aria-hidden="true" />
              That's the whole thesis
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
