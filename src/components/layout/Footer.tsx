import Link from 'next/link';
import { Instagram, Facebook, Twitter, ArrowUpRight } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Dot } from '@/components/ui/Dot';

const footerLinks = [
  {
    heading: 'Use it',
    items: [
      { label: 'Find a tutor', href: '#learn' },
      { label: 'Become a tutor', href: '#teach' },
      { label: 'How it works', href: '#how' },
      { label: 'Browse subjects', href: '#categories' },
    ],
  },
  {
    heading: 'Trust',
    items: [
      { label: 'Safety', href: '#trust' },
      { label: 'Verification', href: '#trust' },
      { label: 'Community rules', href: '#why' },
    ],
  },
  {
    heading: 'tot.zone',
    items: [
      { label: 'Why we exist', href: '#why' },
      { label: 'Help centre', href: '#how' },
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-paper mt-12 md:mt-24">
      <div className="container-warm py-16 md:py-24">
        {/* Big closing line, almost a sign-off */}
        <div className="max-w-3xl">
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-sky">
            <Dot size={6} className="mr-2 align-middle" />
            See you on the inside
          </p>
          <p
            className="mt-5 font-display font-medium text-h1 md:text-display leading-[1.05]"
            style={{ fontVariationSettings: '"opsz" 144' }}
          >
            Built for the Facebook group that always wanted to be a home.
          </p>
        </div>

        <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-8">
          <div className="col-span-2 md:col-span-5">
            <Logo size="nav" variant="dark" />
            <p className="mt-4 max-w-sm text-[14px] leading-[1.7] text-paper/70">
              Teach what you know. Learn what you don't. Same login. Same person.
              Built in South Asia, for South Asia.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="#"
                aria-label="Instagram"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-paper/30 text-paper hover:bg-sky hover:text-ink hover:border-sky transition-colors duration-200"
              >
                <Instagram size={18} strokeWidth={2} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-paper/30 text-paper hover:bg-sky hover:text-ink hover:border-sky transition-colors duration-200"
              >
                <Facebook size={18} strokeWidth={2} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-paper/30 text-paper hover:bg-sky hover:text-ink hover:border-sky transition-colors duration-200"
              >
                <Twitter size={18} strokeWidth={2} />
              </a>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.heading} className="md:col-span-2">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky mb-4">
                {group.heading}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-[14px] text-paper/85 hover:text-sky transition-colors duration-200"
                    >
                      {item.label}
                      <ArrowUpRight size={12} strokeWidth={2.2} aria-hidden="true" className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-6 border-t border-paper/15 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-[12px] text-paper/50">
            © {new Date().getFullYear()} tot.zone. Built in the subcontinent.
          </p>
          <div className="flex items-center gap-2 text-[12px] text-paper/60">
            <span>Pakistan</span>
            <Dot size={3} tone="sky" />
            <span>India</span>
            <Dot size={3} tone="sky" />
            <span>Bangladesh</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
