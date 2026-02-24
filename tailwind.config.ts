import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fef7ee",
          100: "#fdedd3",
          200: "#fad7a5",
          300: "#f6bb6d",
          400: "#f19633",
          500: "#ee7b11",
          600: "#df6108",
          700: "#b94909",
          800: "#933a0f",
          900: "#773110",
        },
        warm: {
          50: "#fdf8f0",
          100: "#f9eddb",
          200: "#f2d8b5",
          300: "#e9bd85",
          400: "#df9a53",
          500: "#d88033",
          600: "#ca6928",
          700: "#a85123",
          800: "#874222",
          900: "#6e381e",
        },
        stone: {
          850: "#292524",
        },
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
