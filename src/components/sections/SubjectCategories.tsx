import Link from 'next/link';
import { subjectCategories } from '@/lib/data';
import { Dot } from '@/components/ui/Dot';

export function SubjectCategories() {
  return (
    <section id="categories" className="py-20 md:py-28">
      <div className="container-warm">
        <div className="md:text-center md:max-w-2xl md:mx-auto">
          <span className="eyebrow inline-flex items-center gap-2">
            <Dot size={5} />
            Browse subjects
          </span>
          <h2
            className="mt-4 font-display font-medium text-h1 text-brown"
            style={{ fontVariationSettings: '"opsz" 144' }}
          >
            What do you want <span className="italic">to learn</span>?
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-brown/75 md:max-w-md md:mx-auto">
            From O Levels to spoken Spanish to learning the tabla. If someone
            knows it, someone here teaches it.
          </p>
        </div>

        {/* Mobile: horizontal scroll. Desktop: wrapping row. */}
        <div
          className="
            mt-10 md:mt-12
            -mx-5 md:mx-0 px-5 md:px-0
            flex md:flex-wrap md:justify-center gap-2 md:gap-2.5
            overflow-x-auto md:overflow-visible
            scrollbar-hidden
          "
          aria-label="Subject categories"
        >
          {subjectCategories.map((category) => (
            <Link
              key={category}
              href="#"
              className="
                shrink-0 inline-flex items-center
                px-4 py-2.5 min-h-[44px]
                bg-blush text-brown
                rounded-full
                text-[13px] font-semibold
                hover:bg-blush/70 hover:text-terracotta-deep
                transition-colors duration-200
              "
            >
              {category}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
