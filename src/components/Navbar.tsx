import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#stack", label: "stack" },
  { href: "#projects", label: "projects" },
  { href: "#experience", label: "experience" },
  { href: "#focus", label: "learning" },
  { href: "#contact", label: "contact" },
] as const;

const RIGHT_TAGS = ["Java", "Spring Boot"] as const;

export const Navbar = React.memo(function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-bg/85 backdrop-blur-[16px] border-b border-line">
      <div className="wrap">
        <div className="flex h-[60px] items-center justify-between gap-8">
          <a
            href="#top"
            className="flex items-center gap-1.5 font-display text-sm font-bold tracking-[-0.02em]"
          >
            <span className="mono text-blue">&gt;</span>
            <span>skmdev</span>
          </a>

          <nav className="hidden items-center gap-7 text-[0.76rem] text-muted md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 font-mono text-[0.64rem] text-muted lg:flex">
            {RIGHT_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-line bg-panel px-2 py-1"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            className="p-1.5 text-muted transition-colors hover:text-white md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {open ? (
          <nav className="flex flex-col gap-1 border-t border-line pb-4 pt-3 font-mono text-[0.78rem] text-muted md:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 transition-colors hover:bg-panel2 hover:text-white"
              >
                {link.label}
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
