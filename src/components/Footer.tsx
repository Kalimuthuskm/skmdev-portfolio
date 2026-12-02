import { revealDelay } from "../utils/reveal";

const FOOTER_TEXT = "© 2026 Kalimuthu S";
const FOOTER_TAGLINE = "trust the process · keep growing · keep learning";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div
        className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 font-mono text-[0.64rem] text-muted"
        data-reveal="fade"
        style={revealDelay(60)}
      >
        <span>{FOOTER_TEXT}</span>
        <span>{FOOTER_TAGLINE}</span>
      </div>
    </footer>
  );
}
