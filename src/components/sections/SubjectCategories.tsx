import Link from 'next/link';
import { subjectCategories } from '@/lib/data';
import { Dot } from '@/components/ui/Dot';

// A wall of subject pills with subtle size and rotation variation, so it reads
// as a sticker wall rather than a uniform tag list.
const variants = [
  'rotate-[-1.5deg] text-[14px]',
  'rotate-[1deg] text-[15px]',
  'rotate-0 text-[13px]',
  'rotate-[2deg] text-[14px]',
  'rotate-[-2deg] text-[16px]',
  'rotate-[0.5deg] text-[13px]',
];

const tones = [
  'bg-card text-ink border-line/60 hover:border-ink',
  'bg-sky text-ink border-transparent hover:bg-ink hover:text-paper',
  'bg-ink text-paper border-transparent hover:bg-card hover:text-ink hover:border-ink',
  'bg-card text-ink border-line/60 hover:border-ink',
];

export function SubjectCategories() {
  return (
    <section id="categories" className="py-24 md:py-32 bg-card border-y border-line/40">
      <div className="container-warm">
        <div className="md:flex md:items-end md:justify-between md:gap-10">
          <div className="max-w-xl">
            <span className="eyebrow inline-flex items-center gap-2">
              <Dot size={5} />
              Subjects
            </span>
            <h2
              className="mt-4 font-display font-medium text-h1 md:text-display text-ink"
              style={{ fontVariationSettings: '"opsz" 144' }}
            >
              What do you want
              <br className="hidden md:block" />
              {' '}<span className="italic">to learn</span> next
              <span className="text-sky">?</span>
            </h2>
          </div>
          <p className="mt-6 md:mt-0 max-w-md text-[15px] leading-[1.7] text-ink/80">
            From O Levels to spoken Spanish to learning the tabla. If somebody
            knows it, somebody here is teaching it.
          </p>
        </div>

        {/* Mobile: horizontal scroll. Desktop: a wall, slightly chaotic on purpose. */}
        <div
          className="
            mt-12 md:mt-16
            -mx-5 md:mx-0 px-5 md:px-0
            flex md:flex-wrap md:justify-center gap-2 md:gap-3
            overflow-x-auto md:overflow-visible
            scrollbar-hidden
          "
          aria-label="Subject categories"
        >
          {subjectCategories.map((category, i) => {
            const variant = variants[i % variants.length];
            const tone = tones[i % tones.length];
            return (
              <Link
                key={category}
                href="#"
                className={`
                  shrink-0 inline-flex items-center
                  px-4 py-2.5 min-h-[44px]
                  rounded-full border font-bold tracking-tight
                  transition-all duration-200 ease-warm
                  ${variant} ${tone}
                `}
              >
                {category}
              </Link>
            );
          })}
        </div>

        <p className="mt-10 text-center text-[13px] text-slate">
          Can't find yours? <Link href="#" className="text-ink font-bold underline underline-offset-4 decoration-sky decoration-2">Request a subject.</Link>
        </p>
      </div>
    </section>
  );
}
