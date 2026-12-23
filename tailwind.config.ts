import type { Config } from "tailwindcss";

// Tailwind can only generate a working `/NN` opacity modifier (e.g. `from-ink/55`)
// when a color resolves through an rgb()/<alpha-value> channel triple — a plain
// `var(--hex)` string silently drops the modifier. These three tokens are the
// ones used with an opacity modifier anywhere in the codebase, so they get a
// companion `--x-rgb` channel triple (see globals.css) and fall back to the
// plain hex variable when no opacity is requested, to keep every existing
// non-opacity usage (borders, text, SVG strokes, etc.) unchanged.
function withOpacity(hexVar: string, rgbVar: string): string {
  // Tailwind's own color-value type doesn't include the function form its
  // runtime actually accepts, so this is cast at the call site below.
  return (({ opacityValue }: { opacityValue?: string }) =>
    opacityValue === undefined ? `var(${hexVar})` : `rgb(var(${rgbVar}) / ${opacityValue})`) as unknown as string;
}

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: withOpacity("--canvas", "--canvas-rgb"),
        "canvas-deep": "var(--canvas-deep)",
        ink: withOpacity("--ink", "--ink-rgb"),
        "ink-soft": "var(--ink-soft)",
        line: "var(--line)",
        accent: {
          DEFAULT: "var(--accent)",
          hover: "var(--accent-hover)",
        },
        spore: "var(--spore)",
        "on-accent": withOpacity("--on-accent", "--on-accent-rgb"),
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      fontSize: {
        h1: ["clamp(2.75rem, 6.2vw + 1rem, 6.25rem)", { lineHeight: "1", letterSpacing: "-0.035em" }],
        h2: ["clamp(2rem, 3.4vw + 1rem, 3.75rem)", { lineHeight: "1.04", letterSpacing: "-0.03em" }],
        h3: ["clamp(1.375rem, 1.1vw + 1rem, 1.75rem)", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        body: ["17px", { lineHeight: "1.6" }],
        "body-lg": ["19px", { lineHeight: "1.6" }],
        small: ["0.875rem", { lineHeight: "1.5" }],
        meta: ["0.8125rem", { lineHeight: "1.5" }],
      },
      borderRadius: {
        card: "20px",
        input: "14px",
        slider: "24px",
      },
      boxShadow: {
        soft: "0 10px 28px -10px rgba(13,27,24,0.14)",
        lift: "0 16px 32px -10px rgba(13,27,24,0.2)",
      },
      maxWidth: {
        container: "1240px",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
        "in-out": "cubic-bezier(0.77, 0, 0.175, 1)",
        drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
