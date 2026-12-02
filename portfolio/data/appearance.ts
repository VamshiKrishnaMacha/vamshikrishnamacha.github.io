export const appearanceOptions = [
  { id: "dark", label: "Dark" },
  { id: "light", label: "Light" },
  { id: "midnight", label: "Midnight" },
  { id: "studio", label: "Studio" },
  { id: "system", label: "System" },
] as const;

export type Appearance = (typeof appearanceOptions)[number]["id"];

export const appearanceKey = "portfolio-theme";
export const colorSchemeQuery = "(prefers-color-scheme: dark)";

export function isAppearance(value: string | null): value is Appearance {
  return appearanceOptions.some(({ id }) => id === value);
}

export function resolveAppearance(appearance: Appearance, darkPreferred: boolean) {
  return appearance === "system" ? darkPreferred ? "dark" : "light" : appearance;
}

export const appearanceInit = `(() => {
  try {
    const saved = localStorage.getItem(${JSON.stringify(appearanceKey)});
    const modes = ${JSON.stringify(appearanceOptions.map(({ id }) => id))};
    if (modes.includes(saved)) {
      document.documentElement.dataset.theme = saved === "system"
        ? (matchMedia(${JSON.stringify(colorSchemeQuery)}).matches ? "dark" : "light")
        : saved;
    }
  } catch {}
})();`;
