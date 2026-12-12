/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A1638',
        surface: '#F7F7F5',
        accent: '#7C3AED',
        'accent-dark': '#6D28D9',
        borderline: '#E9E9E9',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(10, 22, 56, 0.04), 0 12px 32px -12px rgba(10, 22, 56, 0.08)',
        'card-hover': '0 4px 12px rgba(124, 58, 237, 0.08), 0 24px 48px -16px rgba(10, 22, 56, 0.14)',
        glow: '0 0 40px -8px rgba(124, 58, 237, 0.35)',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgba(10, 22, 56,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(10, 22, 56,0.04) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
