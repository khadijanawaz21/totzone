import Link from 'next/link';

type LogoProps = {
  size?: 'small' | 'nav' | 'hero';
  variant?: 'light' | 'dark';
  asLink?: boolean;
};

const sizeClass: Record<NonNullable<LogoProps['size']>, string> = {
  small: 'text-[18px]',
  nav: 'text-[26px] md:text-[30px]',
  hero: 'text-[64px]',
};

export function Logo({ size = 'nav', variant = 'light', asLink = true }: LogoProps) {
  const textColor = variant === 'dark' ? 'text-cream' : 'text-brown';

  const inner = (
    <span
      className={`font-display font-medium leading-none tracking-tight ${sizeClass[size]} ${textColor}`}
      aria-label="tot.zone"
    >
      tot<span className="text-amber">.</span>zone
    </span>
  );

  if (!asLink) return inner;

  return (
    <Link
      href="/"
      className="inline-flex items-center"
      aria-label="tot.zone — home"
    >
      {inner}
    </Link>
  );
}
