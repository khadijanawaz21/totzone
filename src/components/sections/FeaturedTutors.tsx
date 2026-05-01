import Link from 'next/link';
import { ArrowUpRight, Quote, Calendar, Clock } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Tag } from '@/components/ui/Tag';
import { Dot } from '@/components/ui/Dot';
import { featuredTutors, type Tutor } from '@/lib/data';

// Card 1: classic profile with portrait and tags
function ProfileCard({ tutor }: { tutor: Tutor }) {
  return (
    <article className="group relative bg-card border border-line/50 rounded-card p-6 md:p-7 transition-[transform,border-color] duration-300 ease-warm hover:border-ink hover:-translate-y-0.5 h-full flex flex-col">
      <header className="flex items-start gap-4">
        <Avatar name={tutor.name} size="profile" tone="sky" />
        <div className="min-w-0">
          <h3
            className="font-display text-[22px] font-medium text-ink leading-tight"
            style={{ fontVariationSettings: '"opsz" 96' }}
          >
            {tutor.name}
          </h3>
          <p className="text-[13px] text-slate mt-0.5">{tutor.city}</p>
        </div>
      </header>

      <div className="mt-5 flex flex-wrap items-center gap-1.5">
        <Tag tone="sky">{tutor.subject}</Tag>
        <Tag tone="paper">{tutor.style}</Tag>
      </div>

      <p className="mt-5 text-[14px] leading-[1.65] text-ink/80 flex-1">
        {tutor.blurb}
      </p>

      <footer className="mt-6 pt-5 border-t border-line/50 flex items-center justify-between">
        <span className="text-[14px] font-bold text-ink">{tutor.rate}</span>
        <Link
          href="#"
          className="inline-flex items-center gap-1 text-[13px] font-bold text-ink hover:text-slate transition-colors"
        >
          See profile
          <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </footer>
    </article>
  );
}

// Card 2: pull-quote dominant
function QuoteCard({ tutor }: { tutor: Tutor }) {
  return (
    <article className="group relative bg-ink text-paper rounded-card p-6 md:p-7 h-full flex flex-col overflow-hidden">
      <Quote size={36} strokeWidth={1.5} className="text-sky" aria-hidden="true" />
      <p
        className="mt-4 font-display italic text-[22px] md:text-[24px] leading-[1.3] flex-1"
        style={{ fontVariationSettings: '"opsz" 96' }}
      >
        {tutor.blurb}
      </p>
      <footer className="mt-6 pt-5 border-t border-paper/15 flex items-center gap-3">
        <Avatar name={tutor.name} size="card" tone="sky" />
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-bold text-paper">{tutor.name}</p>
          <p className="text-[12px] text-paper/65">{tutor.subject} / {tutor.city}</p>
        </div>
        <Link
          href="#"
          className="text-[12px] font-bold text-sky hover:text-paper transition-colors inline-flex items-center gap-1"
        >
          Profile
          <ArrowUpRight size={12} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </footer>
    </article>
  );
}

// Card 3: stats-forward, looks like a transit card
function StatsCard({ tutor }: { tutor: Tutor }) {
  return (
    <article className="group relative bg-card border border-line/50 rounded-card p-6 md:p-7 h-full flex flex-col hover:border-ink transition-[border-color,transform] duration-300 hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3
            className="font-display text-[22px] font-medium text-ink leading-tight"
            style={{ fontVariationSettings: '"opsz" 96' }}
          >
            {tutor.name}
          </h3>
          <p className="text-[13px] text-slate mt-0.5">{tutor.city}</p>
        </div>
        <Avatar name={tutor.name} size="profile" tone="paper" />
      </div>

      <div className="mt-5">
        <Tag tone="ink">{tutor.subject}</Tag>
      </div>

      <p className="mt-5 text-[14px] leading-[1.65] text-ink/80 flex-1">
        {tutor.blurb}
      </p>

      {/* Stats row treated like a transit ticket */}
      <dl className="mt-6 grid grid-cols-3 border-y border-line/60 divide-x divide-line/60">
        <div className="py-3 pr-3">
          <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate">Booked</dt>
          <dd className="font-display text-[18px] font-medium text-ink mt-1">412</dd>
        </div>
        <div className="py-3 px-3">
          <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate">Repeat</dt>
          <dd className="font-display text-[18px] font-medium text-ink mt-1">73%</dd>
        </div>
        <div className="py-3 pl-3">
          <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate">Rate</dt>
          <dd className="font-display text-[18px] font-medium text-ink mt-1">{tutor.rate.split(' ')[0]}</dd>
        </div>
      </dl>

      <footer className="mt-6 flex items-center justify-between text-[12px] text-slate">
        <span className="inline-flex items-center gap-1.5">
          <Calendar size={13} strokeWidth={2} aria-hidden="true" />
          Mon to Sat
        </span>
        <Link
          href="#"
          className="inline-flex items-center gap-1 text-[13px] font-bold text-ink hover:text-slate transition-colors"
        >
          See profile
          <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </footer>
    </article>
  );
}

const layouts = [ProfileCard, QuoteCard, StatsCard];

export function FeaturedTutors() {
  return (
    <section id="learn" className="py-24 md:py-32">
      <div className="container-warm">
        <div className="md:flex md:items-end md:justify-between md:gap-10 mb-10 md:mb-16">
          <div className="max-w-xl">
            <span className="eyebrow">Real people</span>
            <h2
              className="mt-4 font-display font-medium text-h1 md:text-display text-ink"
              style={{ fontVariationSettings: '"opsz" 144' }}
            >
              Meet some of <br className="hidden md:block" />
              <span className="italic">our tutors</span>
              <span className="text-sky">.</span>
            </h2>
          </div>
          <p className="mt-6 md:mt-0 max-w-md text-[15px] leading-[1.7] text-ink/80">
            Real teachers from real living rooms. The kind your aunty would
            recommend, now with a verified ID and a profile that looks like
            them.
          </p>
        </div>

        <div
          className="
            -mx-5 md:mx-0 px-5 md:px-0
            flex md:grid gap-4 md:gap-6
            md:grid-cols-3
            overflow-x-auto md:overflow-visible
            scrollbar-hidden snap-x snap-mandatory md:snap-none
          "
        >
          {featuredTutors.map((tutor, i) => {
            const Layout = layouts[i % layouts.length] ?? ProfileCard;
            return (
              <div
                key={tutor.name}
                className={`snap-start shrink-0 w-[80vw] sm:w-[60vw] md:w-auto ${
                  i === 1 ? 'md:translate-y-6' : ''
                } ${i === 2 ? 'md:translate-y-2' : ''}`}
              >
                <Layout tutor={tutor} />
              </div>
            );
          })}
        </div>

        <div className="mt-12 md:mt-20 flex items-center gap-3">
          <Link
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-line/60 text-[14px] font-bold text-ink hover:border-ink transition-colors"
          >
            Browse every tutor
            <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </Link>
          <span className="inline-flex items-center gap-1.5 text-[13px] text-slate">
            <Clock size={13} strokeWidth={2} aria-hidden="true" />
            Most reply within an hour
          </span>
        </div>
      </div>
    </section>
  );
}
