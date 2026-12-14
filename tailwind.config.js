/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        // Warm near-black neutrals
        dark: {
          950: '#080807',
          900: '#0c0c0b',
          800: '#131312',
          700: '#1b1b19',
          600: '#252523',
        },
        paper: {
          DEFAULT: '#ecebe5',
          muted: '#a3a199',
          dim: '#64625c',
        },
        line: '#232321',
        // Signal green — "all checks passing"
        primary: {
          200: '#ebffc2',
          300: '#dcff8a',
          400: '#c8f25a',
          500: '#b4e33d',
          600: '#8fb827',
          700: '#6d8c1c',
        },
        // Warm amber — used for writing / articles
        secondary: {
          300: '#ffd08a',
          400: '#f5b454',
          500: '#e89a2c',
          600: '#c47a14',
          700: '#9a5f10',
        },
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'blink': 'blink 1.1s steps(2, start) infinite',
        'marquee': 'marquee 40s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          to: { visibility: 'hidden' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
