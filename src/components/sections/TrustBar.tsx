import { Dot } from '@/components/ui/Dot';

const items = [
  'free to join',
  'every tutor ID-verified',
  'sessions held in our room',
  'taught in Urdu, Hindi, Bangla, English',
  'pay only when it goes well',
  'refunds if it doesn\'t',
];

export function TrustBar() {
  // Repeated three times so the loop stays continuous on wide screens
  const loop = [...items, ...items, ...items];

  return (
    <section
      id="trust"
      className="relative bg-ink text-paper py-10 md:py-14 overflow-hidden"
      aria-label="What you can count on"
    >
      <div className="grain absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="flex animate-marquee whitespace-nowrap min-w-max" aria-hidden="true">
        {loop.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-5 pr-10 font-display italic text-[clamp(2rem,5vw,3.5rem)] font-medium leading-none"
            style={{ fontVariationSettings: '"opsz" 144' }}
          >
            <Dot size={14} />
            {item}
          </span>
        ))}
      </div>
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
