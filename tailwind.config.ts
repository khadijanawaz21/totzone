import type { Config } from 'tailwindcss';

// New palette — cool blues, editorial.
//   paper #BDDDFC  page background
//   sky   #88BDF2  bright accent, the dot, CTA highlight
//   slate #6A89A7  secondary text, soft strokes
//   ink   #384959  primary text, primary CTA fill
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#BDDDFC',
        'paper-deep': '#A7CBED',
        card: '#FFFFFF',
        sky: '#88BDF2',
        'sky-soft': '#D6E9FA',
        slate: '#6A89A7',
        ink: '#384959',
        'ink-soft': '#4F657A',
        line: '#9BC1E5',
        muted: '#7895AC',
        // Sticky-note tones for testimonials, kept loosely blue-family
        note1: '#FFF7D6',
        note2: '#FFE0CC',
        note3: '#E0F0E5',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Bigger, more editorial ranges
        mega: ['clamp(3rem, 9vw + 1rem, 8rem)', { lineHeight: '0.9', letterSpacing: '-0.04em' }],
        display: ['clamp(2.25rem, 5.5vw + 1rem, 4.25rem)', { lineHeight: '1.02', letterSpacing: '-0.025em' }],
        h1: ['clamp(1.875rem, 3vw + 1rem, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        h2: ['clamp(1.625rem, 2vw + 1rem, 2.125rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        h3: ['1.5rem', { lineHeight: '1.25' }],
        h4: ['1.125rem', { lineHeight: '1.4', letterSpacing: '-0.005em' }],
        'body-lg': ['1rem', { lineHeight: '1.7' }],
        body: ['0.9375rem', { lineHeight: '1.7' }],
        small: ['0.8125rem', { lineHeight: '1.5' }],
        label: ['0.6875rem', { lineHeight: '1.2', letterSpacing: '0.12em' }],
      },
      letterSpacing: {
        label: '0.12em',
        eyebrow: '0.14em',
      },
      borderRadius: {
        card: '14px',
        button: '999px', // pill buttons
        tag: '4px',
      },
      transitionTimingFunction: {
        warm: 'cubic-bezier(0.32, 0.72, 0.24, 1.0)',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-slow': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-1deg)' },
          '50%': { transform: 'rotate(1deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        ticker: 'ticker 28s linear infinite',
        marquee: 'marquee-slow 38s linear infinite',
        wiggle: 'wiggle 6s ease-in-out infinite',
        float: 'float 4.5s ease-in-out infinite',
      },
      rotate: {
        '-1.5': '-1.5deg',
        '1.5': '1.5deg',
        '-3.5': '-3.5deg',
        '3.5': '3.5deg',
      },
    },
  },
  plugins: [],
};

export default config;
