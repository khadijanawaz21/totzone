import { Logo } from '@/components/ui/Logo';
import { Dot } from '@/components/ui/Dot';

export const metadata = {
  title: 'Offline',
};

export default function OfflinePage() {
  return (
    <main className="min-h-[100dvh] bg-cream flex items-center justify-center px-6 py-16">
      <div className="max-w-md text-center">
        <Logo size="hero" asLink={false} />

        <div className="mt-10 inline-flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-terracotta">
          <Dot size={5} />
          You're offline
        </div>

        <h1
          className="mt-4 font-display font-medium text-h1 text-brown"
          style={{ fontVariationSettings: '"opsz" 144' }}
        >
          You're offline. <br />
          <span className="italic">Come back</span> when you're connected.
        </h1>

        <p className="mt-4 text-[15px] leading-[1.7] text-brown/75">
          We'll be right here. The internet has a bad day sometimes — that's
          okay.
        </p>
      </div>
    </main>
  );
}
