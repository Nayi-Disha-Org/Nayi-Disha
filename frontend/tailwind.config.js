/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Inter"',
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        mono: [
          '"SF Mono"',
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      colors: {
        navy: "#1B3147",
        coral: "#E86343",
        marigold: "#E89B1E",
        teal: "#1B998B",
        sky: "#2E86DE",
        lavender: "#7A5AF8",
        cream: "#FAF7F2",
        sand: "#F3EFE8",
        ink: {
          DEFAULT: "#1B3147",
          medium: "#536373",
          light: "#718090",
        },
      },
    },
  },
  plugins: [],
};
