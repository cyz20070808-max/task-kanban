export interface ThemeDefinition {
  id: string;
  name: string;
  icon: string;
  variables: Record<string, string>;
}

export function applyTheme(theme: ThemeDefinition): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  Object.entries(theme.variables).forEach(([name, value]) => {
    root.style.setProperty(name, value);
  });
  root.dataset.theme = theme.id;
  root.style.colorScheme = theme.id === "dark" ? "dark" : "light";
}

export function getCssVariable(name: string, fallback = ""): string {
  if (typeof document === "undefined" || typeof window === "undefined")
    return fallback;
  return (
    window
      .getComputedStyle(document.documentElement)
      .getPropertyValue(name)
      .trim() || fallback
  );
}
