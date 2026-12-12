/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pista: '#A8C686',
        'pista-deep': '#789B5A',
        purple: '#7651D6',
        'purple-light': '#EEE8FA',
        'off-white': '#F7F8F4',
        'light-grey': '#E9ECE7',
        ink: '#242820',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(36, 40, 32, 0.05), 0 12px 32px -12px rgba(36, 40, 32, 0.08)',
        card: '0 1px 3px rgba(36, 40, 32, 0.04), 0 8px 24px -8px rgba(118, 81, 214, 0.08)',
      },
    },
  },
  plugins: [],
};
