/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg: { DEFAULT: '#030309', 2: '#07070F', 3: '#0D0D1A' },
        accent: { cyan: '#00F5FF', lime: '#BFFF00' },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'line-grow': 'lineGrow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        lineGrow: {
          '0%, 100%': { transform: 'scaleY(0)', opacity: 0 },
          '50%': { transform: 'scaleY(1)', opacity: 1 },
        },
      },
    },
  },
  plugins: [],
}
