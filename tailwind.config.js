
// /** @type {import('tailwindcss').Config} */
// export default {
//   darkMode: "class", // Enable dark mode via class
//   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// };
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: {
          light: "#f5f5f5",
          dark: "#1a1a1a",
        },
        foreground: {
          light: "#1a1a1a",
          dark: "#f5f5f5",
        },
      },
    },
  },
  plugins: [],
};
