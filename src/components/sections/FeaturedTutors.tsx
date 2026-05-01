import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Tag } from '@/components/ui/Tag';
import { featuredTutors, type Tutor } from '@/lib/data';

function TutorCard({ tutor }: { tutor: Tutor }) {
  return (
    <article
      className="group relative flex flex-col h-full bg-cream border border-border rounded-card p-5 md:p-6 transition-[border-color,transform] duration-300 ease-warm hover:border-terracotta hover:-translate-y-0.5"
    >
      <header className="flex items-start gap-3">
        <Avatar name={tutor.name} size="profile" tone={tutor.tone} />
        <div className="min-w-0">
          <h3
            className="font-display text-[20px] font-medium text-brown leading-tight"
            style={{ fontVariationSettings: '"opsz" 96' }}
          >
            {tutor.name}
          </h3>
          <p className="text-[13px] text-brown/65 mt-0.5">{tutor.city}</p>
        </div>
      </header>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <Tag tone="amber">{tutor.subject}</Tag>
        <Tag>{tutor.style}</Tag>
      </div>

      <p className="mt-4 text-[14px] leading-[1.65] text-brown/80 flex-1">
        {tutor.blurb}
      </p>

      <footer className="mt-5 pt-4 border-t border-border flex items-center justify-between">
        <span className="text-[14px] font-semibold text-brown">{tutor.rate}</span>
        <Link
          href="#"
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-terracotta hover:text-terracotta-deep transition-colors duration-200"
        >
          View profile
          <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
        </Link>
      </footer>
    </article>
  );
}

export function FeaturedTutors() {
  return (
    <section id="learn" className="py-20 md:py-28 bg-cream">
      <div className="container-warm">
        <div className="md:flex md:items-end md:justify-between md:gap-10 mb-10 md:mb-14">
          <div className="max-w-xl">
            <span className="eyebrow">Real people</span>
            <h2
              className="mt-4 font-display font-medium text-h1 text-brown"
              style={{ fontVariationSettings: '"opsz" 144' }}
            >
              Meet some of <span className="italic">our tutors</span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-md text-[15px] leading-[1.7] text-brown/75">
            Real teachers from real living rooms. The kind your aunt would have
            recommended — now with a profile, an intro video, and a verified ID.
          </p>
        </div>

        {/* Mobile: horizontal scroll. Desktop: 3-up grid. */}
        <div
          className="
            -mx-5 md:mx-0 px-5 md:px-0
            flex md:grid gap-4 md:gap-6
            md:grid-cols-3
            overflow-x-auto md:overflow-visible
            scrollbar-hidden snap-x snap-mandatory md:snap-none
          "
        >
          {featuredTutors.map((tutor) => (
            <div
              key={tutor.name}
              className="snap-start shrink-0 w-[78vw] sm:w-[60vw] md:w-auto"
            >
              <TutorCard tutor={tutor} />
            </div>
          ))}
        </div>

        <div className="mt-10 md:mt-14">
          <Link
            href="#"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-terracotta hover:text-terracotta-deep transition-colors duration-200"
          >
            Browse every tutor
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
