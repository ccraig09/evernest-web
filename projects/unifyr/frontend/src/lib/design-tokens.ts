/**
 * Design tokens derived from the Lab Studio (Gemini 3) source of truth:
 * https://github.com/ccraig09/Unifyr-Inspo
 */
export const brandColors = {
  background: "#000000",
  card: "#171717",
  navy: "#0f172a",
  charcoal: "#101010",
  gold: "#facc15",
  goldSecondary: "#fbbf24",
  pink: "#ec4899",
  cyan: "#38bdf8",
  lavender: "#c084fc",
  border: "#272727",
  accent: "#ec4899",
  accentSoft: "#fdf2f8",
  // Neon accent colors from Lab Studio reference
  neonBlue: "#2563EB",
  neonMagenta: "#ec4899",
  neonTeal: "#00FFD4",
  neutral800: "#262626",
  neutral900: "#171717",
};

export const typography = {
  fontFamily: {
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"Space Mono", SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  },
  scale: {
    display: { size: 48, lineHeight: 1.2 },
    h1: { size: 36, lineHeight: 1.3 },
    h2: { size: 28, lineHeight: 1.35 },
    h3: { size: 24, lineHeight: 1.4 },
    h4: { size: 20, lineHeight: 1.45 },
    base: { size: 16, lineHeight: 1.6 },
    sm: { size: 14, lineHeight: 1.6 },
    xs: { size: 12, lineHeight: 1.6 },
  },
};

export const spacing = {
  unit: 4,
  section: 96,
  gutter: 32,
  card: 24,
  compact: 12,
};

export const radii = {
  hero: 24,
  card: 18,
  control: 12,
  pill: 999,
};

export type BrandColor = keyof typeof brandColors;
