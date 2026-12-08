module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: { extend: {
    colors: { bg: "#f5f6fa", panel: "#ffffff", line: "#e4e6ee", red: "#dc2626", ink: "#111827", mute: "#5b6475", ok: "#15803d", warn: "#b45309" },
    fontFamily: { head: ["var(--font-head)", "sans-serif"], body: ["var(--font-body)", "sans-serif"], mono: ["var(--font-mono)", "monospace"] },
  } },
};
