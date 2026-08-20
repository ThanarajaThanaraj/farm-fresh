/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f0f5ee",
          100: "#dce8d6",
          200: "#b9d1ae",
          300: "#8fb480",
          400: "#699659",
          500: "#4a7a4e",
          600: "#385f3c",
          700: "#2f5233",
          800: "#26412a",
          900: "#1e3421",
        },
        harvest: {
          50: "#fdf5e7",
          100: "#faebcb",
          200: "#f3d18c",
          300: "#eeb95a",
          400: "#e8a33d",
          500: "#d68c26",
          600: "#b06f1c",
        },
        clay: "#c1502e",
        cream: "#fbf8f2",
        charcoal: "#26312a",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Work Sans'", "sans-serif"],
      },
      borderRadius: {
        soft: "14px",
      },
    },
  },
  plugins: [],
};
