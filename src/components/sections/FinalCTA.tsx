import { Button } from '@/components/ui/Button';
import { Dot } from '@/components/ui/Dot';

export function FinalCTA() {
  return (
    <section id="cta" className="py-24 md:py-36 relative overflow-hidden">
      {/* Soft motif dots in the negative space */}
      <Dot tone="amber" size={10} className="absolute top-16 left-[10%] hidden md:block" />
      <Dot tone="amber-light" size={6} className="absolute bottom-20 right-[12%] hidden md:block" />
      <Dot tone="amber" size={8} className="absolute top-1/3 right-[18%]" />

      <div className="container-warm">
        <div className="max-w-3xl">
          <span className="eyebrow">Ready when you are</span>
          <h2
            className="mt-4 font-display font-medium leading-[1.05] text-[clamp(2rem,5vw+1rem,3.5rem)] text-brown"
            style={{ fontVariationSettings: '"opsz" 144' }}
          >
            Pick a side<span className="text-amber">.</span> Or{' '}
            <span className="italic">don't</span>. Most people pick both.
          </h2>
          <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-brown/80">
            Free to join. Free to list. The door is always open — for the parent
            looking for a chemistry tutor and the engineer who has been wanting
            to teach guitar for years.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="#" variant="primary" size="lg">
              Start learning
            </Button>
            <Button href="#" variant="secondary" size="lg">
              Become a tutor
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
