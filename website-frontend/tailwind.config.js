import defaultTheme from 'tailwindcss/defaultTheme';
import plugin from 'tailwindcss/plugin';
import typographyPlugin from '@tailwindcss/typography';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,json,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--aw-color-primary)',
        secondary: 'var(--aw-color-secondary)',
        accent: 'var(--aw-color-accent)',
        default: 'var(--aw-color-text-default)',
        muted: 'var(--aw-color-text-muted)',
        // New color palette
        brand: {
          50: '#f0fbff',
          100: '#e0f6fe',
          200: '#b9ecfd',
          300: '#7ddcfb',
          400: '#38c9f7',
          500: '#55c5e6', // Light blue from palette
          600: '#1798a3', // Teal from palette
          700: '#15717a',
          800: '#165964',
          900: '#184854',
        },
        navy: {
          50: '#f1f5fb',
          100: '#e6ecf7',
          200: '#d1dfef',
          300: '#b2c9e3',
          400: '#8fafd5',
          500: '#7496c9',
          600: '#627ebc',
          700: '#576bac',
          800: '#4c598d',
          900: '#355ca8', // Dark blue from palette
        },
      },
      fontFamily: {
        sans: ['var(--aw-font-sans, ui-sans-serif)', ...defaultTheme.fontFamily.sans],
        serif: ['var(--aw-font-serif, ui-serif)', ...defaultTheme.fontFamily.serif],
        heading: ['var(--aw-font-heading, ui-sans-serif)', ...defaultTheme.fontFamily.sans],
      },

      animation: {
        fade: 'fadeInUp 1s both',
      },

      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(2rem)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    typographyPlugin,
    plugin(({ addVariant }) => {
      addVariant('intersect', '&:not([no-intersect])');
    }),
  ],
  darkMode: 'class',
};
