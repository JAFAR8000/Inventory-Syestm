/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        "color-gradiant":
          "linear-gradient(221deg, rgba(100, 255, 150, 1) 0%, rgba(50, 150, 90, 1) 95%)",
        "color-products":
          "linear-gradient(to right, #67C9CB, #5FB5BA, #57A1A8)",
      },
    },
  },
  plugins: [],
};
