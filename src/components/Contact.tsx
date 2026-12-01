import { ArrowUpRight, Mail } from "lucide-react";

const CONTACT_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kalimuthus/" },
  { label: "GitHub", href: "https://github.com/Kalimuthuskm" },
  { label: "Reddit", href: "https://www.reddit.com/user/Kalimuthu_S" },
] as const;

export function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <p className="eyebrow justify-center">Have a backend problem?</p>
        <h2>Let's build something.</h2>
        <p>
          If you're building backend systems, learning something difficult, or
          have an interesting engineering problem, feel free to reach out.
        </p>

        <div className="contact-actions">
          <a className="pill pill-primary" href="mailto:skm@skmdev.in">
            <span className="icon">
              <Mail size={12} />
            </span>
            skm@skmdev.in
          </a>
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.label}
              className="pill pill-ghost"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
              <ArrowUpRight size={12} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
