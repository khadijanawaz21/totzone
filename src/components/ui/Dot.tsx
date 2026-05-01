type DotProps = {
  size?: number;
  tone?: 'sky' | 'ink' | 'slate';
  className?: string;
  ariaHidden?: boolean;
};

export function Dot({ size = 8, tone = 'sky', className = '', ariaHidden = true }: DotProps) {
  const color = tone === 'sky' ? 'bg-sky' : tone === 'ink' ? 'bg-ink' : 'bg-slate';
  return (
    <span
      aria-hidden={ariaHidden}
      className={`inline-block rounded-full ${color} ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
