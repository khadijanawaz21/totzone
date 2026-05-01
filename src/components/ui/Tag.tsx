import type { ReactNode } from 'react';

type TagProps = {
  children: ReactNode;
  tone?: 'sky' | 'paper' | 'ink' | 'note1' | 'note2' | 'note3';
  className?: string;
};

const palettes: Record<NonNullable<TagProps['tone']>, string> = {
  sky: 'bg-sky text-ink',
  paper: 'bg-paper text-ink',
  ink: 'bg-ink text-paper',
  note1: 'bg-note1 text-ink',
  note2: 'bg-note2 text-ink',
  note3: 'bg-note3 text-ink',
};

export function Tag({ children, tone = 'paper', className = '' }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-tag px-2.5 py-[4px] text-[11px] font-bold uppercase tracking-[0.08em] ${palettes[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
