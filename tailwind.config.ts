import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          DEFAULT: "#a435f0",
          dark: "#8710d8",
          ink: "#1c1d1f",
          muted: "#6a6f73",
          line: "#d1d7dc",
          bg: "#f7f9fa",
          star: "#b4690e",
          starBg: "#f3ca8c",
        },
      },
      boxShadow: {
        card: "0 2px 4px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.08)",
        cardHover: "0 2px 4px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
