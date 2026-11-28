import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sanctuary: {
          canvas: "#FBF9F6",
          surface: "#FFFFFF",
          oat: "#F5EFE8",
          apricot: "#FAF1E8",
          status: "#F6EBE2",
          command: "#F3E8DE",
          espresso: "#3D322C",
          cocoa: "#6B5E56",
          taupe: "#92857D",
          border: "#EAE0D6",
          "border-strong": "#D8C7B8",
        },
        clay: {
          50: "#F7E8DF",
          100: "#F6E5DA",
          200: "#EAD0BF",
          500: "#BA6E4E",
          600: "#A85D3E",
          700: "#8F4D32",
          800: "#7E432B",
        },
        bronze: {
          50: "#F6EFE2",
          200: "#E3D5BC",
          600: "#9A6F2E",
          700: "#7C5621",
        },
        coral: {
          50: "#FBECEB",
          200: "#F2C9C6",
          600: "#BF5B54",
          700: "#B55049",
          800: "#943F3A",
        },
      },
      fontFamily: {
        heading: ["var(--font-outfit)", "system-ui", "sans-serif"],
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(61, 50, 44, 0.06)",
        "glass-elevated": "0 20px 45px -10px rgba(61, 50, 44, 0.10)",
        glow: "0 0 25px -5px rgba(168, 93, 62, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
