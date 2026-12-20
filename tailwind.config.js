/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        card: '#161616',
        card2: '#1E1E1E',
        line: '#262626',
        violet: '#8B5CF6',
        violetSoft: '#A78BFA',
        lime: '#D4FF3F',
        muted: '#9C9C9C',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      fontWeight: {
        500: '500',
        600: '600',
        700: '700',
        800: '800',
      },
      borderRadius: {
        xl2: '20px',
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(0,0,0,0.8)',
        card: '0 10px 30px -12px rgba(0,0,0,0.7)',
        glow: '0 0 40px -8px rgba(139,92,246,0.55)',
        lime: '0 0 34px -6px rgba(212,255,63,0.45)',
      },
    },
  },
  plugins: [],
}
