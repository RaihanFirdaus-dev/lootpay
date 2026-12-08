module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: { extend: {
    colors: { bg: "#f3f4f8", panel: "#ffffff", line: "#d9dce6", red: "#d92d34", ink: "#1b1d27", mute: "#586075", ok: "#12805c", warn: "#9a5b00" },
    fontFamily: { head: ["var(--font-head)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
  } },
};
