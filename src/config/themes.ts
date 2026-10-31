export interface ThemeDefinition {
  id: string;
  name: string;
  icon: string;
  variables: Record<string, string>;
}

export const themes: ThemeDefinition[] = [
  {
    id: "light",
    name: "亮色",
    icon: "☀️",
    variables: {
      "--color-bg": "#f4f5fb",
      "--color-bg-image":
        "radial-gradient(circle at 12% 8%, #e8ebff 0%, transparent 45%), radial-gradient(circle at 88% 4%, #ffe9f3 0%, transparent 40%)",
      "--color-surface": "#ffffff",
      "--color-surface-2": "#f8fafc",
      "--color-border": "#e6e8f0",
      "--color-text": "#1f2937",
      "--color-text-muted": "#6b7280",
      "--color-primary": "#6366f1",
      "--color-primary-hover": "#4f46e5",
      "--color-primary-soft": "#eef2ff",
      "--color-accent": "#ec4899",
      "--color-success": "#10b981",
      "--color-warning": "#f59e0b",
      "--color-danger": "#ef4444",
      "--color-star": "#f59e0b",
      "--color-column-bg": "#eceef7",
      "--color-column-hover": "#e4e7f4",
      "--gradient-primary":
        "linear-gradient(135deg, #6366f1 0%, #8b5cf6 55%, #ec4899 100%)",
      "--color-shadow": "rgba(17, 24, 39, 0.08)",
      "--shadow-card":
        "0 2px 6px rgba(17, 24, 39, 0.06), 0 10px 24px -12px rgba(17, 24, 39, 0.16)",
      "--shadow-lift": "0 12px 32px -10px rgba(79, 70, 229, 0.28)",
    },
  },
  {
    id: "dark",
    name: "暗色",
    icon: "🌙",
    variables: {
      "--color-bg": "#0f172a",
      "--color-bg-image":
        "radial-gradient(circle at 10% 0%, rgba(99, 102, 241, 0.22) 0%, transparent 45%), radial-gradient(circle at 90% 5%, rgba(236, 72, 153, 0.16) 0%, transparent 40%)",
      "--color-surface": "#1e293b",
      "--color-surface-2": "#253247",
      "--color-border": "#344155",
      "--color-text": "#e2e8f0",
      "--color-text-muted": "#94a3b8",
      "--color-primary": "#818cf8",
      "--color-primary-hover": "#a5b4fc",
      "--color-primary-soft": "#312e81",
      "--color-accent": "#f472b6",
      "--color-success": "#34d399",
      "--color-warning": "#fbbf24",
      "--color-danger": "#f87171",
      "--color-star": "#fbbf24",
      "--color-column-bg": "#162033",
      "--color-column-hover": "#1b2940",
      "--gradient-primary":
        "linear-gradient(135deg, #6366f1 0%, #8b5cf6 55%, #ec4899 100%)",
      "--color-shadow": "rgba(0, 0, 0, 0.4)",
      "--shadow-card":
        "0 2px 8px rgba(0, 0, 0, 0.35), 0 14px 28px -16px rgba(0, 0, 0, 0.55)",
      "--shadow-lift": "0 14px 34px -10px rgba(99, 102, 241, 0.45)",
    },
  },
  {
    id: "colorful",
    name: "多彩",
    icon: "🎨",
    variables: {
      "--color-bg": "#fff7fb",
      "--color-bg-image":
        "radial-gradient(circle at 8% 6%, #dbeafe 0%, transparent 42%), radial-gradient(circle at 92% 8%, #fce7f3 0%, transparent 42%), radial-gradient(circle at 50% 100%, #ede9fe 0%, transparent 50%)",
      "--color-surface": "#ffffff",
      "--color-surface-2": "#fef6fb",
      "--color-border": "#f3d9ea",
      "--color-text": "#3b1d4e",
      "--color-text-muted": "#8b6b9e",
      "--color-primary": "#db2777",
      "--color-primary-hover": "#be185d",
      "--color-primary-soft": "#fdf2f8",
      "--color-accent": "#7c3aed",
      "--color-success": "#0d9488",
      "--color-warning": "#ea580c",
      "--color-danger": "#e11d48",
      "--color-star": "#f59e0b",
      "--color-column-bg": "#fdf0fa",
      "--color-column-hover": "#fbe4f6",
      "--gradient-primary":
        "linear-gradient(135deg, #db2777 0%, #7c3aed 55%, #2563eb 100%)",
      "--color-shadow": "rgba(219, 39, 119, 0.12)",
      "--shadow-card":
        "0 2px 6px rgba(124, 58, 237, 0.08), 0 12px 26px -14px rgba(219, 39, 119, 0.32)",
      "--shadow-lift": "0 14px 32px -10px rgba(219, 39, 119, 0.4)",
    },
  },
];

export const DEFAULT_THEME_ID = "light";

export function getTheme(id: string | null | undefined): ThemeDefinition {
  return themes.find((theme) => theme.id === id) ?? themes[0];
}
