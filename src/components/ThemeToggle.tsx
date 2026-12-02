import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

const STORAGE_KEY = "skmdev-theme";
const FADE_MS = 520;

function currentTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(currentTheme);
  const timer = useRef<number | undefined>(undefined);
  const isLight = theme === "light";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage can be blocked; the session still switches */
    }
  }, [theme]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const toggle = () => {
    const root = document.documentElement;
    root.classList.add("theme-transition");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      root.classList.remove("theme-transition");
    }, FADE_MS);

    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
      title={`Switch to ${isLight ? "dark" : "light"} mode`}
      onClick={toggle}
      className="relative inline-flex h-9 w-16 shrink-0 items-center rounded-full border border-line bg-panel2 p-1 text-muted transition-colors hover:border-blue"
    >
      <span
        className={`absolute inset-y-1 left-1 flex h-7 w-7 items-center justify-center rounded-full bg-bg shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isLight ? "translate-x-7" : "translate-x-0"
        }`}
      >
        {isLight ? (
          <Sun size={14} className="text-[var(--color-amber,#e43d12)]" />
        ) : (
          <Moon size={14} className="text-blue2" />
        )}
      </span>
      <span className="pointer-events-none flex w-full items-center justify-between px-1.5">
        <Moon size={12} className={isLight ? "opacity-40" : "opacity-0"} />
        <Sun size={12} className={isLight ? "opacity-0" : "opacity-40"} />
      </span>
    </button>
  );
}

export default ThemeToggle;
