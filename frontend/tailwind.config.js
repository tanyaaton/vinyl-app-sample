/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'jacquarda': ['Jacquarda Bastarda 9', 'serif'],
        'sheppards': ['Mrs Sheppards', 'cursive'],
        'courier': ['Courier Prime', 'monospace'],
      },
      colors: {
        'vinyl-yellow': '#F4D03F',
        'paper-beige': '#F5F1E8',
      },
    },
  },
  plugins: [],
}

// Made with Bob
