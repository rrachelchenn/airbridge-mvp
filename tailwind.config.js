/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.18)',
        card: '0 6px 18px rgba(0,0,0,0.10)',
      },
    },
  },
  plugins: [],
}

