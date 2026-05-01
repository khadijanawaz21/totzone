import Link from 'next/link';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Dot } from '@/components/ui/Dot';

const footerLinks = [
  {
    heading: 'Platform',
    items: [
      { label: 'Find a tutor', href: '#learn' },
      { label: 'Become a tutor', href: '#teach' },
      { label: 'How it works', href: '#how' },
      { label: 'Subjects', href: '#categories' },
    ],
  },
  {
    heading: 'Trust',
    items: [
      { label: 'Safety', href: '#trust' },
      { label: 'Verification', href: '#trust' },
      { label: 'Community guidelines', href: '#why' },
    ],
  },
  {
    heading: 'Company',
    items: [
      { label: 'About', href: '#why' },
      { label: 'Help', href: '#how' },
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-cream border-t border-blush mt-12 md:mt-24">
      <div className="container-warm py-14 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-8">
          <div className="col-span-2 md:col-span-5">
            <Logo size="nav" />
            <p className="mt-4 max-w-xs text-[15px] leading-[1.7] text-brown/75">
              In the zone — teach and be taught. Built for the South Asian
              subcontinent. Built for the Facebook group that always wanted to be a
              home.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-border text-brown/80 hover:text-terracotta hover:border-terracotta transition-colors duration-200"
              >
                <Instagram size={18} strokeWidth={1.75} />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-border text-brown/80 hover:text-terracotta hover:border-terracotta transition-colors duration-200"
              >
                <Facebook size={18} strokeWidth={1.75} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-border text-brown/80 hover:text-terracotta hover:border-terracotta transition-colors duration-200"
              >
                <Twitter size={18} strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.heading} className="md:col-span-2">
              <h4 className="eyebrow mb-4">{group.heading}</h4>
              <ul className="flex flex-col gap-2.5">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-brown/80 hover:text-terracotta transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-border flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-[13px] text-brown/60">
            © {new Date().getFullYear()} tot.zone — built in the subcontinent.
          </p>
          <div className="flex items-center gap-2 text-[13px] text-brown/60">
            <span>Pakistan</span>
            <Dot size={4} />
            <span>India</span>
            <Dot size={4} />
            <span>Bangladesh</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
