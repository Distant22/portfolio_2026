import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class", // 關鍵：啟用 class 模式
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // 你可以自定義深色模式的背景色
        darkBg: "#121212", 
      },
    },
  },
  plugins: [],
};
export default config;