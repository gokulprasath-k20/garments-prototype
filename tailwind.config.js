/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          emerald: {
            DEFAULT: '#1a4d3e',
            light: '#2a6b57',
            dark: '#12382d',
            subtle: '#eaf2ee',
          },
          gold: {
            DEFAULT: '#d4af37',
            hover: '#c59b27',
            light: '#f4ebcb',
            dark: '#9b7e1e',
          },
          ivory: {
            DEFAULT: '#fcfbf7',
            warm: '#f7f5f0',
            border: '#e8e4d8',
          },
          charcoal: {
            DEFAULT: '#222222',
            dark: '#1a1a1a',
            muted: '#555555',
            light: '#888888',
          },
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Cormorant', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
