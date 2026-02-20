/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#2f2f2f",
        paper: "#f9f7f1",
        gold: "#d4af37"
      },
      fontFamily: {
        serif: ['"Droid Serif"', "serif"],
        display: ['"Playfair Display"', "serif"]
      }
    }
  },
  plugins: [],
}
