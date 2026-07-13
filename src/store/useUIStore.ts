import { create } from "zustand";

type Theme = "light" | "dark";

interface UIState {
  theme: Theme;
  sidebarOpen: boolean;
  toggleTheme: () => void;
  setSidebar: (open: boolean) => void;
}

function initialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem("mercato-theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  localStorage.setItem("mercato-theme", theme);
}

export const useUIStore = create<UIState>((set, get) => {
  const theme = initialTheme();
  if (typeof window !== "undefined") applyTheme(theme);
  return {
    theme,
    sidebarOpen: false,
    toggleTheme: () => {
      const next = get().theme === "dark" ? "light" : "dark";
      applyTheme(next);
      set({ theme: next });
    },
    setSidebar: (open) => set({ sidebarOpen: open }),
  };
});
