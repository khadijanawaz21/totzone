import { Dot } from '@/components/ui/Dot';

// The emotional core. Terracotta background, cream type, generous breathing room.
// This is the one section that breaks the cream monotony — by design.
export function WhySection() {
  return (
    <section
      id="why"
      className="relative bg-terracotta text-cream py-24 md:py-36 overflow-hidden"
    >
      {/* Decorative dots — restrained */}
      <Dot tone="amber-light" size={12} className="absolute top-16 left-8 md:left-20" />
      <Dot tone="amber" size={8} className="absolute bottom-20 right-12 md:right-32" />
      <Dot tone="amber-light" size={6} className="absolute top-1/2 right-[8%] hidden md:block" />

      <div className="container-warm">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-amber-light">
            <Dot tone="amber" size={6} />
            Why we exist
          </span>

          <h2
            className="mt-6 font-display font-medium text-h1 md:text-display leading-[1.05] text-cream"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
          >
            People are still posting in <span className="italic">Facebook groups</span> to
            find tutors<span className="text-amber-light">.</span>
          </h2>

          <p className="mt-8 max-w-xl text-[16px] md:text-[18px] leading-[1.7] text-cream/90">
            Not because better options don't exist — but because every existing
            platform is too complicated, too expensive, too western, or too
            exclusive to feel like it was made for them.
          </p>

          <p className="mt-5 max-w-xl text-[16px] md:text-[18px] leading-[1.7] text-cream/90">
            tot.zone is what the Facebook group was always trying to be. Simpler.
            Safer. Fairer. Built for this world, not adapted for it.
          </p>
        </div>
      </div>
    </section>
  );
}
