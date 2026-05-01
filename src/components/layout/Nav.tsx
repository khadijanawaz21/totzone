'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';

const links = [
  { label: 'Teach', href: '#teach' },
  { label: 'Learn', href: '#learn' },
  { label: 'About', href: '#why' },
  { label: 'How it works', href: '#how' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-cream transition-[border-color,backdrop-filter] duration-300 ${
        scrolled ? 'border-b border-border/80 backdrop-blur-sm bg-cream/90' : 'border-b border-transparent'
      }`}
    >
      <div className="container-warm flex items-center justify-between h-[68px] md:h-[76px]">
        <Logo size="nav" />

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-brown/80 hover:text-terracotta transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button href="#cta" variant="primary" size="sm" className="hidden sm:inline-flex">
            Get started
          </Button>
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center h-11 w-11 -mr-2 rounded-button text-brown"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu size={24} strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50 bg-cream md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="container-warm flex items-center justify-between h-[68px]">
            <Logo size="nav" />
            <button
              type="button"
              className="inline-flex items-center justify-center h-11 w-11 -mr-2 rounded-button text-brown"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={24} strokeWidth={1.75} />
            </button>
          </div>
          <nav className="container-warm flex flex-col gap-1 mt-4" aria-label="Mobile primary">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-4 font-display text-[28px] font-medium text-brown border-b border-border"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-8">
              <Button href="#cta" variant="primary" size="lg" onClick={() => setOpen(false)}>
                Get started
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
