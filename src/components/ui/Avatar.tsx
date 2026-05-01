type AvatarProps = {
  name: string;
  size?: 'card' | 'profile' | 'hero';
  tone?: 'blush' | 'amber';
};

const sizes: Record<NonNullable<AvatarProps['size']>, string> = {
  card: 'h-9 w-9 text-[13px]',
  profile: 'h-12 w-12 text-[15px]',
  hero: 'h-16 w-16 text-lg',
};

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return '';
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? '' : '';
  return (first + last).toUpperCase();
}

export function Avatar({ name, size = 'card', tone = 'blush' }: AvatarProps) {
  const palette =
    tone === 'amber'
      ? 'bg-amber-light text-terracotta-deep'
      : 'bg-blush text-brown';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-full font-sans font-semibold ${palette} ${sizes[size]}`}
    >
      {initials(name)}
    </span>
  );
}
