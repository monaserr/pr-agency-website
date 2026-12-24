/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#faf6ef',
        paper: '#fffdf8',
        ink: '#1d2420',
        muted: '#5d6a62',
        pine: { DEFAULT: '#23483a', light: '#2f6b52', deep: '#173a2d' },
        gold: { DEFAULT: '#c69a4a', dark: '#8a6420', pale: '#f3d9a4' },
        blush: '#f0ddc8',
        line: '#e4dacb',
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', 'Fraunces', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 24px 48px rgba(50,60,50,.12)',
        float: '0 24px 50px rgba(50,40,20,.16)',
        arch: '0 40px 80px rgba(60,45,20,.18)',
      },
    },
  },
  plugins: [],
};
