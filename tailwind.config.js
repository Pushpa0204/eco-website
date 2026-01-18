/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        eco: {
          green: {
            50: "#f0f9f4",
            100: "#dcf2e3",
            200: "#bce5cc",
            300: "#8fd1a8",
            400: "#5ab37d",
            500: "#3a9660",
            600: "#2b7a4e",
            700: "#246241",
            800: "#204e36",
            900: "#1c412e",
          },
          beige: {
            50: "#faf9f7",
            100: "#f5f3f0",
            200: "#eae6df",
            300: "#d9d2c6",
            400: "#c4b9a8",
            500: "#b09f8a",
            600: "#9a8770",
            700: "#7f6f5c",
            800: "#695c4d",
            900: "#574d42",
          },
          brown: {
            50: "#faf8f6",
            100: "#f5f0eb",
            200: "#e8ddd0",
            300: "#d9c4b0",
            400: "#c8a88c",
            500: "#b8906a",
            600: "#a67c56",
            700: "#8a6647",
            800: "#6f5239",
            900: "#5a4230",
          },
        },
      },
    },
  },
  plugins: [],
}
