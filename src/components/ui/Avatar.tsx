type AvatarProps = {
  name: string;
  size?: 'card' | 'profile' | 'hero';
  tone?: 'sky' | 'ink' | 'paper';
};

const sizes: Record<NonNullable<AvatarProps['size']>, string> = {
  card: 'h-9 w-9 text-[13px]',
  profile: 'h-12 w-12 text-[15px]',
  hero: 'h-16 w-16 text-lg',
};

const palettes: Record<NonNullable<AvatarProps['tone']>, string> = {
  sky: 'bg-sky text-ink',
  ink: 'bg-ink text-paper',
  paper: 'bg-paper-deep text-ink',
};

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return '';
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? '' : '';
  return (first + last).toUpperCase();
}

export function Avatar({ name, size = 'card', tone = 'sky' }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-full font-sans font-bold ${palettes[tone]} ${sizes[size]}`}
    >
      {initials(name)}
    </span>
  );
}
