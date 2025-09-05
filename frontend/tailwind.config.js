/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      gridTemplateColumns: {
        auto: "repeat(auto-fill, minmax(200px, 1fr))",
      },
      colors: {
        primary: "#5f6fff",
      },
    },
  },
  safelist: ["grid-cols-auto"], // optional, but recommended if purging dynamic usage
  plugins: [],
};
