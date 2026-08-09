import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        leaf: { deep: "#14301C", DEFAULT: "#2E6B3A", soft: "#3F7D49" },
        turmeric: { DEFAULT: "#EFA829", deep: "#D18F13" },
        kumkum: "#B33A26",
        rice: { DEFAULT: "#FBF7EA", dim: "#F3ECDA" },
        ink: { DEFAULT: "#221F15", soft: "#5A5442" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(20, 48, 28, 0.12)",
        cardlg: "0 22px 44px rgba(20, 48, 28, 0.2)",
      },
      borderRadius: {
        leaf: "30px 30px 30px 8px",
      },
    },
  },
  plugins: [],
};
export default config;
