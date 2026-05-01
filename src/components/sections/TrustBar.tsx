import { Dot } from '@/components/ui/Dot';

const items = [
  'ID verified tutors',
  'Sessions recorded for safety',
  'Taught in your language',
  'Refunds when something goes wrong',
];

export function TrustBar() {
  return (
    <section
      id="trust"
      className="relative border-y border-border py-3 md:py-5 overflow-hidden"
      aria-label="Why families trust tot.zone"
    >
      {/* Mobile: ticker. Doubled to make the loop seamless. */}
      <div className="md:hidden flex animate-ticker whitespace-nowrap min-w-max" aria-hidden="true">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 px-5 text-[13px] text-terracotta font-medium"
          >
            <Dot size={5} />
            {item}
          </span>
        ))}
      </div>
      {/* Screen-reader friendly version */}
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {/* Desktop: static centered row */}
      <div className="hidden md:flex container-warm items-center justify-center flex-wrap gap-x-8 gap-y-2 text-[13px] text-terracotta font-medium">
        {items.map((item, i) => (
          <span key={item} className="inline-flex items-center gap-2.5">
            <Dot size={5} />
            {item}
            {i < items.length - 1 && <span aria-hidden="true" className="ml-6 text-terracotta/30">/</span>}
          </span>
        ))}
      </div>
    </section>
  );
}
