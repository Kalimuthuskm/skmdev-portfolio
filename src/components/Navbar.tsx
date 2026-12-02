import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#stack", label: "stack", id: "stack" },
  { href: "#projects", label: "projects", id: "projects" },
  { href: "#experience", label: "experience", id: "experience" },
  { href: "#focus", label: "learning", id: "focus" },
  { href: "#contact", label: "contact", id: "contact" },
] as const;

export const Navbar = React.memo(function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);

      // The section whose top has passed the nav is the current one.
      let current = "";
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id);
        if (section && section.getBoundingClientRect().top <= 140) {
          current = link.id;
        }
      }

      // A short final section can never reach the top; highlight it at the end.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) current = NAV_LINKS[NAV_LINKS.length - 1].id;

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="wrap">
        <div
          className={`nav-enter mt-4 flex h-14 items-center justify-between gap-3 rounded-full border px-3 pl-5 backdrop-blur-xl transition-colors duration-300 sm:gap-5 ${
            scrolled
              ? "border-line bg-[var(--color-nav-bg)] shadow-[var(--shadow-nav)]"
              : "border-line/60 bg-[var(--color-nav-bg)]"
          }`}
        >
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="flex shrink-0 items-center gap-1.5 font-display text-sm font-bold tracking-[-0.02em]"
          >
            <span className="mono text-blue">&gt;</span>
            <span>skmdev</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`rounded-full px-3 py-1.5 text-[0.76rem] transition-colors ${
                    isActive
                      ? "bg-panel2 text-text"
                      : "text-muted hover:text-text"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-1 rounded-full border border-line bg-panel px-3 py-1.5 font-mono text-[0.68rem] text-soft transition-colors hover:border-blue hover:text-text sm:inline-flex"
            >
              let&apos;s talk
              <ArrowUpRight size={12} />
            </a>

            <ThemeToggle />

            <button
              type="button"
              className="rounded-full p-2 text-muted transition-colors hover:bg-panel2 hover:text-text md:hidden"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <nav className="mt-2 flex flex-col gap-1 rounded-2xl border border-line bg-[var(--color-nav-bg)] p-2 font-mono text-[0.78rem] text-muted shadow-[var(--shadow-nav)] backdrop-blur-xl md:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-panel2 hover:text-text ${
                  active === link.id ? "bg-panel2 text-text" : ""
                }`}
              >
                {link.label}
                <span className="text-muted2">0{NAV_LINKS.indexOf(link) + 1}</span>
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
});

Navbar.displayName = "Navbar";

export default Navbar;
