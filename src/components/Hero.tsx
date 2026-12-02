import { revealDelay } from "../utils/reveal";

const HERO_CODE = `@Service
public class Developer {

  private final Backend backend;

  public Developer(Backend backend) {
    this.backend = backend;
  }

  public String whoAmI() {
    return "Java · Spring Boot · PostgreSQL";
  }

  public String mindset() {
    return "trust the process";
  }
}`;

const HERO_STATS = [
  { strong: "2024", label: "B.Sc. completed" },
  { strong: "Java", label: "primary language" },
  { strong: "Backend", label: "main focus" },
  { strong: "∞", label: "keep learning" },
] as const;

const HERO_SOCIALS = [
  { label: "linkedin", href: "https://www.linkedin.com/in/kalimuthus/" },
  { label: "github", href: "https://github.com/Kalimuthuskm" },
  { label: "email", href: "mailto:skm@skmdev.in" },
  { label: "reddit", href: "https://www.reddit.com/user/Kalimuthu_S" },
] as const;

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <p
              className="hero-prompt"
              data-reveal="fade"
              style={revealDelay(60)}
            >
              $ whoami
            </p>

            <h1 data-reveal="up" style={revealDelay(140)}>
              Kalimuthu <span className="accent">S.</span>
            </h1>

            <p className="hero-role" data-reveal="up" style={revealDelay(220)}>
              Java Backend Developer <span className="text-muted">·</span> Zha
              Technologies
            </p>

            <p className="hero-desc" data-reveal="up" style={revealDelay(300)}>
              I build backend systems with Java and Spring Boot, and I care
              about what happens behind the API — databases, security, queues,
              transactions and distributed workflows.
            </p>

            <div className="hero-actions" data-reveal="up" style={revealDelay(380)}>
              <a href="#projects" className="btn primary">
                view projects
              </a>
              <a
                href="https://github.com/Kalimuthuskm"
                target="_blank"
                rel="noopener noreferrer"
                className="btn outline"
              >
                github ↗
              </a>
            </div>

            <div
              className="hero-socials"
              data-reveal="up"
              style={revealDelay(450)}
            >
              {HERO_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="term" data-reveal="scale" style={revealDelay(300)}>
            <div className="term-bar">
              <span className="term-dot" />
              <span className="term-dot" />
              <span className="term-dot" />
              <span className="term-title">Developer.java</span>
            </div>
            <div className="term-body">
              <pre className="code">
                <code>{HERO_CODE}</code>
              </pre>
            </div>
          </div>
        </div>

        <div className="stats" data-reveal="fade" style={revealDelay(520)}>
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="stat">
              <strong>{stat.strong}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
