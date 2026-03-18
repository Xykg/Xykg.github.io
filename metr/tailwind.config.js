/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#08080f',
        'accent-from': '#2563eb',
        'accent-to': '#06b6d4',
        'card-bg': 'rgba(255,255,255,0.05)',
        'border': 'rgba(255,255,255,0.12)',
      },
    },
  },
  plugins: [],
}












