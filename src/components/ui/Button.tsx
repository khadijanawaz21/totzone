import Link from 'next/link';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-button font-sans font-semibold tracking-tight transition-colors duration-200 ease-warm select-none disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  // Amber CTA — the single most important action
  primary:
    'bg-amber text-brown hover:bg-[#e29420] active:bg-[#d18a1d] focus-visible:bg-[#e29420]',
  // Terracotta outlined — secondary
  secondary:
    'bg-transparent border-[1.5px] border-terracotta text-terracotta hover:bg-terracotta hover:text-cream active:bg-terracotta-deep active:border-terracotta-deep',
  // Ghost — tertiary
  ghost: 'bg-transparent text-brown hover:bg-blush/40 active:bg-blush/60',
};

const sizes: Record<Size, string> = {
  sm: 'text-[12px] px-4 py-2 min-h-[40px]',
  md: 'text-[13px] px-[22px] py-[10px] min-h-[44px]',
  lg: 'text-[14px] px-7 py-3 min-h-[52px]',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

type ButtonAsButton = CommonProps & ComponentPropsWithoutRef<'button'> & { href?: never };
type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<'a'>, 'href'>;

type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const variant = props.variant ?? 'primary';
    const size = props.size ?? 'md';
    const classes = `${base} ${variants[variant]} ${sizes[size]} ${props.className ?? ''}`;

    if ('href' in props && props.href) {
      const { href, external, variant: _v, size: _s, className: _c, children, ...rest } = props;
      if (external) {
        return (
          <a
            ref={ref as React.Ref<HTMLAnchorElement>}
            href={href}
            className={classes}
            target="_blank"
            rel="noopener noreferrer"
            {...rest}
          >
            {children}
          </a>
        );
      }
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...rest}
        >
          {children}
        </Link>
      );
    }

    const { variant: _v, size: _s, className: _c, children, ...rest } = props as ButtonAsButton;
    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} className={classes} {...rest}>
        {children}
      </button>
    );
  }
);
