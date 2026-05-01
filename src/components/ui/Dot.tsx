type DotProps = {
  size?: number;
  tone?: 'amber' | 'amber-light';
  className?: string;
  ariaHidden?: boolean;
};

// The amber dot is the meeting point — used as a decorative motif throughout
// the brand. Kept restrained: section markers, list bullets, dividers.
export function Dot({ size = 8, tone = 'amber', className = '', ariaHidden = true }: DotProps) {
  const color = tone === 'amber' ? 'bg-amber' : 'bg-amber-light';
  return (
    <span
      aria-hidden={ariaHidden}
      className={`inline-block rounded-full ${color} ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
