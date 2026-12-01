import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#projects", label: "work" },
  { href: "#stack", label: "stack" },
  { href: "#experience", label: "experience" },
  { href: "#focus", label: "learning" },
  { href: "#about", label: "about" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="nav-shell">
      <div className="wrap">
        <nav className="nav-pill" aria-label="Primary">
          <a href="#top" className="nav-brand">
            <span className="mark">&gt;</span>
            <span>skmdev</span>
          </a>

          <div className="nav-links flex items-center">
            {NAV_LINKS.map((link) => (
              <a key={link.label} className="nav-link" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <a className="nav-cta" href="#contact">
            let's talk
            <ArrowUpRight size={13} />
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </nav>

        {open ? (
          <div className="nav-sheet">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}>
              contact ↗
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
