/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Big Shoulders Display"', "sans-serif"],
        text: ["Archivo", "sans-serif"],
      },
      colors: {
        board: "#0d0c0a",
        gold: "#b78947",
        ink: "#17120a",
        cream: "#ebe3d2",
      },
    },
  },
  plugins: [],
};
