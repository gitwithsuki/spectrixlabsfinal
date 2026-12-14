/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        midnight: {
          950: '#030711',
          900: '#060B18',
          800: '#0A1122',
          700: '#101A33',
          600: '#16233F',
        },
        volt: {
          300: '#67E8F9',
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2',
        },
        neon: {
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
        },
        amberGlow: {
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
        },
      },
      boxShadow: {
        'glow-cyan': '0 0 24px rgba(34, 211, 238, 0.35), 0 0 60px rgba(34, 211, 238, 0.12)',
        'glow-amber': '0 0 24px rgba(251, 191, 36, 0.30), 0 0 60px rgba(251, 191, 36, 0.10)',
        'card-cyan': '0 0 0 1px rgba(34,211,238,0.25), 0 18px 50px -12px rgba(8,145,178,0.35)',
        'card-amber': '0 0 0 1px rgba(251,191,36,0.25), 0 18px 50px -12px rgba(245,158,11,0.30)',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'dash-flow': {
          to: { strokeDashoffset: '-1000' },
        },
      },
      animation: {
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3.5s ease-in-out infinite',
        scanline: 'scanline 6s linear infinite',
        'dash-flow': 'dash-flow 12s linear infinite',
      },
    },
  },
  plugins: [],
};
