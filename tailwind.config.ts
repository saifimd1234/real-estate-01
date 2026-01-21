import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        grey: {
          "08": "#141414",
          "10": "#1A1A1A",
          "15": "#262626",
          "20": "#333333",
          "30": "#4D4D4D",
          "40": "#666666",
          "50": "#808080",
          "60": "#999999",
        },
        purple: {
          "60": "#703BF7",
          "75": "#A685FA",
        },
      },
      fontFamily: {
        urbanist: ["var(--font-urbanist)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
