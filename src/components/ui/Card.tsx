import type { ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section';
};

export function Card({ children, className = '', as: As = 'div' }: CardProps) {
  return (
    <As
      className={`bg-card border border-line/50 rounded-card px-5 py-6 transition-[border-color,transform] duration-300 ease-warm ${className}`}
    >
      {children}
    </As>
  );
}
