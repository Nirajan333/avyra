import type { Config } from 'tailwindcss'

/**
 * Design tokens live here and in the CSS variables in src/index.css.
 * Change a colour, font or radius once and the whole site follows.
 */
const token = (name: string) => `rgb(var(${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        paper: token('--paper'),
        blush: token('--blush'),
        'blush-deep': token('--blush-deep'),
        ink: token('--ink'),
        taupe: token('--taupe'),
        plum: token('--plum'),
        'on-plum': token('--on-plum'),
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Schibsted Grotesk Variable"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.75rem, 1.5rem + 11vw, 11rem)', { lineHeight: '0.88', letterSpacing: '-0.035em' }],
        'display-lg': ['clamp(3rem, 1.75rem + 5.5vw, 7rem)', { lineHeight: '0.94', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(2.25rem, 1.5rem + 3vw, 4.5rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-card': ['clamp(2rem, 1.2rem + 2.2vw, 3.5rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(1.65rem, 1.3rem + 1.3vw, 2.5rem)', { lineHeight: '1.08', letterSpacing: '-0.01em' }],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgb(var(--ink) / 0.04), 0 14px 36px -14px rgb(var(--ink) / 0.2)',
        lift: '0 2px 4px rgb(var(--ink) / 0.05), 0 30px 70px -24px rgb(var(--ink) / 0.35)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 45s linear infinite',
      },
      maxWidth: {
        page: '1440px',
      },
    },
  },
  plugins: [],
} satisfies Config
