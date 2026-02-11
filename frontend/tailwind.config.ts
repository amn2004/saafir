import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#14532d",
        accent: "#16a34a",
        muted: "#0f172a",
      },
    },
  },
  plugins: [],
};

export default config;
