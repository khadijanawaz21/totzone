import { Avatar } from '@/components/ui/Avatar';
import { testimonials } from '@/lib/data';

// Sticky-note treatment. Three notes, three different bg tones, each rotated
// just enough that the page reads like someone pinned them to a corkboard.
const notePalette = [
  { bg: 'bg-note1', rotate: 'rotate-[-2deg]', shadow: 'shadow-[3px_5px_0_rgba(56,73,89,0.18)]' },
  { bg: 'bg-note2', rotate: 'rotate-[1.5deg]', shadow: 'shadow-[3px_5px_0_rgba(56,73,89,0.18)]' },
  { bg: 'bg-note3', rotate: 'rotate-[-1deg]', shadow: 'shadow-[3px_5px_0_rgba(56,73,89,0.18)]' },
];

export function SocialProof() {
  return (
    <section id="teach" className="py-24 md:py-32">
      <div className="container-warm">
        <div className="md:flex md:items-end md:justify-between md:gap-10 mb-14 md:mb-20">
          <div className="max-w-xl">
            <span className="eyebrow">Voices</span>
            <h2
              className="mt-4 font-display font-medium text-h1 md:text-display text-ink"
              style={{ fontVariationSettings: '"opsz" 144' }}
            >
              A parent. A student. <br className="hidden md:block" />
              <span className="italic">A tutor</span>
              <span className="text-sky">.</span>
            </h2>
          </div>
          <p className="mt-6 md:mt-0 max-w-md text-[15px] leading-[1.7] text-ink/80">
            Three voices. The same platform. The same login. The same person
            sometimes too.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {testimonials.map((t, i) => {
            const { bg, rotate, shadow } = notePalette[i % notePalette.length] ?? notePalette[0]!;
            return (
              <article
                key={t.name}
                className={`relative ${bg} ${rotate} ${shadow} rounded-md p-7 md:p-8 ${
                  i === 1 ? 'md:translate-y-8' : ''
                } ${i === 2 ? 'md:-translate-y-3' : ''}`}
              >
                {/* Pretend pin */}
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-6 w-5 h-5 rounded-full bg-ink ring-4 ring-paper"
                />

                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.16em] text-ink/65">
                  {t.role} / {t.city}
                </span>

                <p
                  className="mt-5 font-display text-[22px] md:text-[24px] leading-[1.35] text-ink"
                  style={{ fontVariationSettings: '"opsz" 96' }}
                >
                  "{t.body}"
                </p>

                <footer className="mt-7 flex items-center gap-3">
                  <Avatar name={t.name} size="card" tone="ink" />
                  <p className="text-[13px] font-bold text-ink">{t.name}</p>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
