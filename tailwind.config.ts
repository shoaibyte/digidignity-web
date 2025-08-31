import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1280px" } },
    extend: {
      backgroundImage: {
        "radial-faded": "radial-gradient(60% 60% at 70% 10%, rgba(59,130,246,0.15), transparent 60%), radial-gradient(40% 40% at 20% 80%, rgba(147,51,234,0.12), transparent 60%)"
      }
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
