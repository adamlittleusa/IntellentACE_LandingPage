/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Intellent palette: dark navy / slate / electric blue / white
        ink: {
          950: "#05070D",
          900: "#0A0F1C",
          800: "#0F1626",
          700: "#141C32",
          600: "#1A2440",
        },
        slate: {
          850: "#10172A",
        },
        electric: {
          DEFAULT: "#3B82F6",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
        },
        cyan: {
          glow: "#22D3EE",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(180deg, rgba(10,15,28,0) 0%, rgba(10,15,28,1) 90%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(59,130,246,0.25), 0 10px 40px -10px rgba(59,130,246,0.35)",
      },
    },
  },
  plugins: [],
};
