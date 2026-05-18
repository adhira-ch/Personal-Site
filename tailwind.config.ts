import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "portfolio-purple": "hsl(270 55% 58%)",
        "portfolio-navy": "hsl(230 45% 18%)",
      },
      keyframes: {
        jump: {
          "0%, 50%": {
            transform: "translateY(0%)",
            animationTimingFunction: "ease-in",
          },
          "25%": {
            transform: "translateY(-25%)",
            animationTimingFunction: "ease-out",
          },
        },
      },
      backgroundImage: {
        "gradient-orange": "linear-gradient(to right, #f97316, #e11d48)",
      },
      fontFamily: {
        mono: [
          "'Fira Code'",
          "'JetBrains Mono'",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "Liberation Mono",
          "Courier New",
          "monospace",
        ],
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("daisyui"),
  ],
  daisyui: {
    themes: ["cmyk", "night"],
    darkTheme: "night",
  },
  darkMode: ["class", '[data-theme="night"]'],
};

export default config;
