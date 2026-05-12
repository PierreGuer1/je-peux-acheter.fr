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
        primary: "#1d4ed8",
        success: "#16a34a",
        error: "#dc2626",
        "text-main": "#111827",
        "text-secondary": "#6b7280",
        "text-disabled": "#9ca3af",
        "card-border": "#e5e7eb",
        "input-bg": "#f9fafb",
      },
      fontFamily: {
        sans: ["Figtree", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
