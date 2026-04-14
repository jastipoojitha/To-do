/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#f8fafc',
        surface: '#ffffff',
        primary: '#0d47a1',
        'primary-hover': '#1565c0',
        'primary-light': '#e3f2fd',
        danger: '#e11d48',
        'danger-bg': '#fff1f2',
        border: '#e2e8f0',
        brand: '#0a58ca',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
