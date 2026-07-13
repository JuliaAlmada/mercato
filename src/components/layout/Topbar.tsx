import { Menu, Moon, Sun, Search, Bell } from "lucide-react";
import { useUIStore } from "@/store/useUIStore";

export function Topbar({ title }: { title: string }) {
  const { theme, toggleTheme, setSidebar } = useUIStore();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-surface/80 px-4 backdrop-blur-md sm:px-6">
      <button
        onClick={() => setSidebar(true)}
        className="rounded-lg p-2 text-muted hover:bg-surface-2 lg:hidden"
        aria-label="Abrir menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <h1 className="text-lg font-semibold text-text">{title}</h1>

      <div className="ml-auto flex items-center gap-2">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" />
          <input
            placeholder="Buscar..."
            className="h-9 w-56 rounded-lg border border-border bg-surface-2 pl-9 pr-3 text-sm text-text placeholder:text-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          />
        </div>

        <button
          className="relative rounded-lg p-2 text-muted hover:bg-surface-2"
          aria-label="Notificações"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger ring-2 ring-surface" />
        </button>

        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-muted hover:bg-surface-2"
          aria-label="Alternar tema"
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>
      </div>
    </header>
  );
}
