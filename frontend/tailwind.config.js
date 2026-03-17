/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        slateNight: "#07111f",
        cyanGlow: "#4deeea",
        sunrise: "#ff7a59",
        goldRush: "#ffd166",
        haze: "#bed6ff"
      },
      fontFamily: {
        display: ["Sora", "ui-sans-serif", "system-ui"],
        body: ["Manrope", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        glass: "0 24px 80px rgba(15, 23, 42, 0.28)",
        neon: "0 0 40px rgba(77, 238, 234, 0.28)"
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(255,255,255,.12) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};
