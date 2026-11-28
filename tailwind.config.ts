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
          taupe: "#70635B",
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
          600: "#B24942",
          700: "#9A3B35",
          800: "#88342E",
        },
      },
      fontFamily: {
        heading: ["var(--font-outfit)", "system-ui", "sans-serif"],
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
