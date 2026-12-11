/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{astro,html,js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#020617',
        surface: '#0f172a',
        'surface-alt': '#111c33',
        glass: 'rgba(15, 23, 42, 0.55)',
        'glass-border': 'rgba(148, 163, 184, 0.14)',
        'text-primary': '#f8fafc',
        'text-secondary': '#94a3b8',
        'text-muted': '#64748b',
        primary: '#2563eb',
        'primary-hover': '#1d4ed8',
        'primary-glow': 'rgba(37, 99, 235, 0.35)',
        accent: '#38bdf8',
        'accent-hover': '#0ea5e9',
        border: 'rgba(148, 163, 184, 0.14)',
        focus: '#38bdf8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.2)',
        md: '0 8px 24px -8px rgb(0 0 0 / 0.5)',
        lg: '0 20px 40px -12px rgb(0 0 0 / 0.6)',
        glow: '0 0 32px rgba(37, 99, 235, 0.25)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.65s ease-out forwards',
        'wipe-in': 'wipeIn 0.65s ease-out forwards',
        float: 'float 6s ease-in-out infinite',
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
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' },
        },
      },
    },
  },
  plugins: [],
};
