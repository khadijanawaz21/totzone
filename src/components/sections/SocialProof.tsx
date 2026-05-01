import { Avatar } from '@/components/ui/Avatar';
import { Tag } from '@/components/ui/Tag';
import { testimonials } from '@/lib/data';
import { Dot } from '@/components/ui/Dot';

export function SocialProof() {
  return (
    <section id="teach" className="py-20 md:py-28 bg-blush/25">
      <div className="container-warm">
        <div className="max-w-2xl">
          <span className="eyebrow inline-flex items-center gap-2">
            <Dot size={5} />
            From the people who use it
          </span>
          <h2
            className="mt-4 font-display font-medium text-h1 text-brown"
            style={{ fontVariationSettings: '"opsz" 144' }}
          >
            A parent. A student. A tutor<span className="text-amber">.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-brown/75 max-w-md">
            Three voices. The same platform. The same login.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((t, i) => (
            <article
              key={t.name}
              className={`
                relative bg-cream border border-border rounded-card p-6 md:p-7
                ${i === 1 ? 'md:translate-y-4' : ''}
                ${i === 2 ? 'md:-translate-y-2' : ''}
              `}
            >
              <Tag tone={i === 1 ? 'amber' : 'blush'}>{t.role}</Tag>

              <p
                className="mt-5 font-display text-[20px] md:text-[22px] leading-[1.4] text-brown"
                style={{ fontVariationSettings: '"opsz" 96' }}
              >
                "{t.body}"
              </p>

              <footer className="mt-6 flex items-center gap-3">
                <Avatar name={t.name} size="card" tone={t.tone} />
                <div>
                  <p className="text-[13px] font-semibold text-brown">{t.name}</p>
                  <p className="text-[12px] text-brown/60">{t.city}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
