import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // pink pastel, permintaan klien
      colors: { emerald: { 50: '#fdf5f6', 100: '#fbeaee', 200: '#f5d5dd', 300: '#edbac7', 400: '#e39fb0', 500: '#cf8296', 600: '#b0647a', 700: '#935266', 800: '#764253', 900: '#5f3844', 950: '#42262f' }, teal: { 50: '#fdf5f6', 100: '#fbeaee', 200: '#f5d5dd', 300: '#edbac7', 400: '#e39fb0', 500: '#cf8296', 600: '#b0647a', 700: '#935266', 800: '#764253', 900: '#5f3844', 950: '#42262f' }, green: { 50: '#fdf5f6', 100: '#fbeaee', 200: '#f5d5dd', 300: '#edbac7', 400: '#e39fb0', 500: '#cf8296', 600: '#b0647a', 700: '#935266', 800: '#764253', 900: '#5f3844', 950: '#42262f' } },
      fontFamily: {
        sans: ['var(--font-inter)'],
        oswald: ['var(--font-oswald)'],
        script: ['"Dancing Script"', 'cursive'],
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
