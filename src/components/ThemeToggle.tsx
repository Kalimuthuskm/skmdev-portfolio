import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => {
    finished: Promise<void>;
    ready: Promise<void>;
  };
};

const STORAGE_KEY = "skmdev-theme";
const FADE_MS = 620;

function currentTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(currentTheme);
  const [flipping, setFlipping] = useState(false);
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

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next: Theme = isLight ? "dark" : "light";

    // Briefly debounce so a double click can't queue two transitions.
    if (flipping) return;
    setFlipping(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFlipping(false), FADE_MS);

    const commit = () => {
      flushSync(() => setTheme(next));
    };

    const doc = document as ViewTransitionDocument;

    // A circular reveal from the switch reads smoother than a page-wide fade.
    if (doc.startViewTransition && !prefersReducedMotion()) {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      root.style.setProperty("--theme-x", `${Math.round(x)}px`);
      root.style.setProperty("--theme-y", `${Math.round(y)}px`);
      root.style.setProperty("--theme-r", `${Math.round(radius)}px`);
      root.dataset.themeAnimation = "circle";

      const transition = doc.startViewTransition(commit);
      transition.finished.finally(() => {
        delete root.dataset.themeAnimation;
      });
      return;
    }

    // Fallback: cross-fade every surface together.
    root.classList.add("theme-transition");
    timer.current = window.setTimeout(() => {
      root.classList.remove("theme-transition");
      setFlipping(false);
    }, FADE_MS);
    commit();
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
      title={`Switch to ${isLight ? "dark" : "light"} mode`}
      onClick={toggle}
      disabled={flipping}
      className="relative inline-flex h-9 w-16 shrink-0 items-center rounded-full border border-line bg-panel2 p-1 text-muted transition-colors duration-500 hover:border-blue disabled:cursor-default"
    >
      <span
        className={`absolute inset-y-1 left-1 flex h-7 w-7 items-center justify-center rounded-full bg-bg shadow-sm transition-transform duration-[600ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isLight ? "translate-x-7" : "translate-x-0"
        }`}
      >
        <span
          className={`flex transition-transform duration-[600ms] ease-[cubic-bezier(0.34,1.2,0.64,1)] ${
            isLight ? "rotate-0" : "-rotate-180"
          }`}
        >
          {isLight ? (
            <Sun size={14} className="text-[var(--color-amber,#e43d12)]" />
          ) : (
            <Moon size={14} className="text-blue2" />
          )}
        </span>
      </span>
      <span className="pointer-events-none flex w-full items-center justify-between px-1.5">
        <Moon
          size={12}
          className={`transition-opacity duration-500 ${
            isLight ? "opacity-40" : "opacity-0"
          }`}
        />
        <Sun
          size={12}
          className={`transition-opacity duration-500 ${
            isLight ? "opacity-0" : "opacity-40"
          }`}
        />
      </span>
    </button>
  );
}

export default ThemeToggle;
