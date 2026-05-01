import type { ReactNode } from 'react';

type TagProps = {
  children: ReactNode;
  tone?: 'blush' | 'amber';
  className?: string;
};

export function Tag({ children, tone = 'blush', className = '' }: TagProps) {
  const palette =
    tone === 'amber'
      ? 'bg-amber-light text-terracotta-deep'
      : 'bg-blush text-brown';

  return (
    <span
      className={`inline-flex items-center rounded-tag px-2 py-[3px] text-[11px] font-semibold uppercase tracking-[0.05em] ${palette} ${className}`}
    >
      {children}
    </span>
  );
}
