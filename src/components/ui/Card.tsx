import type { ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section';
};

export function Card({ children, className = '', as: As = 'div' }: CardProps) {
  return (
    <As
      className={`bg-cream border border-border rounded-card px-4 py-5 transition-[border-color,transform] duration-300 ease-warm ${className}`}
    >
      {children}
    </As>
  );
}
