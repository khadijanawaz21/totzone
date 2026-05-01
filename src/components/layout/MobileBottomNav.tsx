'use client';

import { Home, Search, BookOpen, User } from 'lucide-react';
import Link from 'next/link';

const items = [
  { label: 'Home', href: '/', Icon: Home, active: true },
  { label: 'Search', href: '#categories', Icon: Search, active: false },
  { label: 'Sessions', href: '#how', Icon: BookOpen, active: false },
  { label: 'Profile', href: '#cta', Icon: User, active: false },
];

export function MobileBottomNav() {
  return (
    <nav
      aria-label="Bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-cream border-t border-border"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="flex items-stretch justify-around">
        {items.map(({ label, href, Icon, active }) => (
          <li key={label} className="flex-1">
            <Link
              href={href}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 min-h-[56px] text-[10px] font-semibold uppercase tracking-[0.06em] transition-colors duration-200 ${
                active ? 'text-terracotta' : 'text-brown/60 hover:text-terracotta'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
