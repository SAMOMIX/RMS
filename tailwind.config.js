/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b1220",
        night: "#07111f",
        mist: "#e8edf5",
        sand: "#e8d3a7",
        amber: "#c98b2c",
        brand: "#174b8a",
        slate: "#101b30"
      },
      fontFamily: {
        sans: ["var(--font-manrope)"],
        display: ["var(--font-cormorant)"]
      },
      boxShadow: {
        soft: "0 25px 80px rgba(8, 18, 34, 0.22)",
        glow: "0 20px 60px rgba(201, 139, 44, 0.25)"
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at 20% 10%, rgba(201,139,44,0.25), transparent 30%), radial-gradient(circle at 80% 0%, rgba(23,75,138,0.28), transparent 30%), linear-gradient(135deg, #08111f 0%, #101b30 55%, #07111f 100%)"
      }
    }
  },
  plugins: []
};
