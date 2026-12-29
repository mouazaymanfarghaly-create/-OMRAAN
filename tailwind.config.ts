import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { navy: "#10243A", gold: "#C6A15B", canvas: "#F5F7FA" } } },
  plugins: []
};
export default config;
