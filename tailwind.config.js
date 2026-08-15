/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f4f6fb',
          950: '#05070d',
          900: '#090d16',
          850: '#0c111c',
          800: '#111828',
          700: '#1b2337',
          600: '#2a334a',
          500: '#414d6b',
          400: '#6b7793',
          300: '#98a2b8',
          200: '#c4cade',
          100: '#e6e9f2',
        },
        accent: {
          DEFAULT: '#7c8aff',
          50: '#f1f2ff',
          100: '#e3e5ff',
          200: '#c3c7ff',
          300: '#a0a6ff',
          400: '#8b93ff',
          500: '#7c8aff',
          600: '#5b63e8',
          700: '#4548c4',
          800: '#39399e',
          900: '#2c2c76',
        },
        cyan: {
          glow: '#5eead4',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)',
        'radial-fade': 'radial-gradient(ellipse at top, rgba(124,138,255,0.16), transparent 60%)',
      },
      backgroundSize: {
        grid: '44px 44px',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(124,138,255,0.15), 0 8px 40px -8px rgba(124,138,255,0.35)',
        'glow-sm': '0 0 0 1px rgba(124,138,255,0.12), 0 4px 20px -6px rgba(124,138,255,0.25)',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.08)' },
          '66%': { transform: 'translate(-25px, 20px) scale(0.95)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        blob: 'blob 16s infinite ease-in-out',
        'fade-up': 'fade-up 0.6s ease-out forwards',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
