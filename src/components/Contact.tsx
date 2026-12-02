import { revealDelay } from "../utils/reveal";

const CONTACT_SOCIALS = [
  { label: "linkedin", value: "in/kalimuthus", href: "https://www.linkedin.com/in/kalimuthus/" },
  { label: "github", value: "Kalimuthuskm", href: "https://github.com/Kalimuthuskm" },
  { label: "reddit", value: "Kalimuthu_S", href: "https://www.reddit.com/user/Kalimuthu_S" },
  { label: "email", value: "skm@skmdev.in", href: "mailto:skm@skmdev.in" },
] as const;

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="term" data-reveal="scale">
          <div className="term-bar">
            <span className="term-dot" />
            <span className="term-dot" />
            <span className="term-dot" />
            <span className="term-title">~/skmdev/contact</span>
          </div>

          <div className="contact-panel">
            <div className="contact-main" data-reveal="up" style={revealDelay(80)}>
              <p className="contact-prompt">$ echo "let's build something"</p>
              <h2>Let's build something meaningful.</h2>
              <p>
                If you're building backend systems, learning something difficult,
                or have an interesting engineering problem, feel free to reach
                out.
              </p>
              <a href="mailto:skm@skmdev.in" className="btn primary">
                send email ↗
              </a>
            </div>

            <div className="contact-side" data-reveal="up" style={revealDelay(180)}>
              {CONTACT_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  className="social-row"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{social.label}</span>
                  <span className="arrow">{social.value} ↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
