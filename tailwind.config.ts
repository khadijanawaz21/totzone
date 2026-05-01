import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FDF8F4',
        blush: '#F5C4B3',
        'terracotta-light': '#F0997B',
        terracotta: '#D85A30',
        'terracotta-deep': '#993C1D',
        brown: '#3D1A08',
        'amber-light': '#FAC775',
        amber: '#EF9F27',
        border: '#F0D9CE',
        muted: '#8C4A2F',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Brand type scale
        display: ['clamp(2.25rem, 5.5vw + 1rem, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        h1: ['clamp(1.875rem, 3vw + 1rem, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        h2: ['clamp(1.625rem, 2vw + 1rem, 2rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        h3: ['1.5rem', { lineHeight: '1.25' }],
        h4: ['1.125rem', { lineHeight: '1.4', letterSpacing: '-0.005em' }],
        'body-lg': ['1rem', { lineHeight: '1.7' }],
        body: ['0.9375rem', { lineHeight: '1.7' }],
        small: ['0.8125rem', { lineHeight: '1.5' }],
        label: ['0.6875rem', { lineHeight: '1.2', letterSpacing: '0.08em' }],
      },
      letterSpacing: {
        label: '0.08em',
        eyebrow: '0.1em',
      },
      borderRadius: {
        card: '10px',
        button: '8px',
        tag: '4px',
      },
      boxShadow: {
        // Depth from borders, never drop shadows. These are subtle focus rings only.
        focus: '0 0 0 2px rgba(216, 90, 48, 0.4)',
      },
      transitionTimingFunction: {
        warm: 'cubic-bezier(0.32, 0.72, 0.24, 1.0)',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        ticker: 'ticker 28s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
