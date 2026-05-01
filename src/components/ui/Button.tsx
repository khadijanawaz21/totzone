import Link from 'next/link';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'sky';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-button font-sans font-semibold tracking-tight transition-[background-color,color,transform,border-color] duration-200 ease-warm select-none disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  // Solid ink, confident and dark
  primary:
    'bg-ink text-paper hover:bg-[#2d3c4a] active:bg-[#243140] active:translate-y-[1px]',
  // Sky, bright accent
  sky:
    'bg-sky text-ink hover:bg-[#75b1ee] active:bg-[#5fa3e8] active:translate-y-[1px]',
  // Slate outline
  secondary:
    'bg-transparent border-[1.5px] border-ink text-ink hover:bg-ink hover:text-paper active:bg-ink/95 active:translate-y-[1px]',
  ghost: 'bg-transparent text-ink hover:bg-paper-deep active:bg-paper-deep/80',
};

const sizes: Record<Size, string> = {
  sm: 'text-[12px] px-4 py-2 min-h-[40px]',
  md: 'text-[13px] px-6 py-3 min-h-[44px]',
  lg: 'text-[14px] px-8 py-3.5 min-h-[52px]',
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
