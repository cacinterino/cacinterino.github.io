/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{astro,html,js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#fdfaf6',
        surface: '#ffffff',
        'surface-alt': '#f5efe7',
        'text-primary': '#3a2e25',
        'text-secondary': '#6b5b52',
        'text-muted': '#a8988f',
        primary: '#e07a5f',
        'primary-hover': '#c46a4e',
        'primary-glow': 'rgba(224, 122, 95, 0.15)',
        accent: '#8a9a5b',
        'accent-hover': '#7a8a4e',
        border: '#e8dccf',
        focus: '#e07a5f',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        md: '8px',
        lg: '12px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -1px rgb(0 0 0 / 0.06)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -2px rgb(0 0 0 / 0.05)',
        glow: '0 0 20px rgba(224, 122, 95, 0.2)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.65s ease-out forwards',
        'wipe-in': 'wipeIn 0.65s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        wipeIn: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
      },
    },
  },
  plugins: [],
};
