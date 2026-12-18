/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#19251F",
        pine: "#22312A",
        graphite: "#171A18",
        gold: "#B99A68",
        bronze: "#9A7B4F",
        limestone: "#E9E3D8",
        ivory: "#F7F4ED",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
