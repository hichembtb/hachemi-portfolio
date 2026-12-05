/**
 * Registry of visual themes. To add one: add an entry here and a stylesheet
 * scoped to `[data-theme="<id>"]` (see playful.css), imported in the root layout.
 */
export const themes = [
  {
    id: "editorial",
    label: "Editorial",
    themeColor: "#0a0a0a",
    preview: { canvas: "#0a0a0a", swatches: ["#f2f0ec", "#e10b2a"] },
    companion: false,
    projectReveal: "shot",
  },
  {
    id: "playful",
    label: "Playful",
    themeColor: "#bfe8d4",
    preview: { canvas: "#bfe8d4", swatches: ["#6a48f5", "#ffd84d", "#ff9ec4"] },
    companion: true,
    projectReveal: "pop",
  },
] as const;

export type Theme = (typeof themes)[number];
export type ThemeId = Theme["id"];

export const defaultTheme: ThemeId = "editorial";
export const themeStorageKey = "theme";

export const getTheme = (id: string | null | undefined): Theme =>
  themes.find((theme) => theme.id === id) ?? themes[0];
