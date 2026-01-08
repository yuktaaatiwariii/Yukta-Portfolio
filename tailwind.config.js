// tailwind.config.js

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        orbit: {
          "0%": {
            transform:
              "rotate(calc(var(--angle) * 1deg)) translateX(var(--radius)) rotate(calc(var(--angle) * -1deg))",
          },
          "100%": {
            transform:
              "rotate(calc(var(--angle) * 1deg + 360deg)) translateX(var(--radius)) rotate(calc(var(--angle) * -1deg - 360deg))",
          },
        },
      },

      animation: {
        orbit: "orbit var(--duration, 20s) linear infinite",
      },
        screens:{
         'lg': { 'max': '1350px' },
         'sm': { 'max': '900px' },    
         'md':{'max':'700px'}
      },
    },
  },
  plugins: [],
};

