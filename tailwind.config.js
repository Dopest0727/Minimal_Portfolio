/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html", // if you have a root HTML file
    "./src/**/*.{js,jsx,ts,tsx}", // scan all JS/JSX/TS/TSX files in src
  ],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"], // custom Google font
      },
    },
  },
  plugins: [],
};
