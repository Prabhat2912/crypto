/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0C1B16",
          soft: "#142A22",
        },
        forest: {
          DEFAULT: "#0E2921",
          deep: "#081B16",
          light: "#1B3A30",
        },
        paper: "#F2F3EE",
        surface: "#FBFCF8",
        line: "#DCE0D7",
        muted: "#5B675F",
        lime: {
          DEFAULT: "#D8F26C",
          dark: "#B9D94A",
        },
        clay: "#D1542E",
        up: "#0F7B55",
        down: "#BE3A2B",
        warn: "#A97412",
        rail: {
          bright: "#C4CFC8",
          muted: "#A9B6AE",
          dim: "#8FA097",
        },
      },
      fontFamily: {
        sans: ["Archivo", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Archivo", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"Spline Sans Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        lift: "0 24px 48px -32px rgba(12, 27, 22, 0.4)",
      },
      keyframes: {
        livePulse: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.8)" },
        },
      },
      animation: {
        "live-pulse": "livePulse 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
