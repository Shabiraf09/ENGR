// /** @type {import('tailwindcss').Config} */
// export default {
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#008751",
        darkGreen: "#0F5E3A",
        lightGreen: "#EAF7F0",
      },
    },
  },
  plugins: [],
}