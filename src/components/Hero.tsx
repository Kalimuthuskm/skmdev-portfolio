import { ArrowUpRight, Mail } from "lucide-react";

const HERO_META = [
  "Java 21 · Spring Boot",
  "PostgreSQL · jOOQ",
  "RabbitMQ · Redis",
  "Docker · Linux",
] as const;

const HERO_SERVICES = ["postgres", "redis", "rabbitmq"] as const;

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">Hi, I'm Kalimuthu (skmdev)</p>

            <h1>
              I'm a Java
              <br />
              Backend <span className="accent">Developer.</span>
            </h1>

            <p className="hero-sub">
              One developer. From data model to production — I build backend
              systems with Java and Spring Boot, and I care about what happens
              behind the API.
            </p>

            <div className="hero-actions">
              <a className="pill" href="mailto:skm@skmdev.in">
                <span className="icon">
                  <Mail size={12} />
                </span>
                skm@skmdev.in
              </a>
              <a
                className="pill pill-ghost"
                href="https://www.linkedin.com/in/kalimuthus/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
                <ArrowUpRight size={12} />
              </a>
              <a
                className="pill pill-ghost"
                href="https://github.com/Kalimuthuskm"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <ArrowUpRight size={12} />
              </a>
            </div>

            <div className="hero-meta">
              {HERO_META.map((item, index) => (
                <span key={item} className="flex items-center gap-2.5">
                  {index > 0 ? <span className="dot">·</span> : null}
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="soft hero-panel">
            <div className="panel-head">
              <span className="panel-dot" />
              backend.system
              <span className="panel-status">RUNNING</span>
            </div>

            <div className="diagram">
              <div className="diagram-node wide">client</div>
              <div className="diagram-link" />
              <div className="diagram-node wide accent">
                api · Spring Boot
              </div>
              <div className="diagram-link" />
              <div className="diagram-layer">
                {HERO_SERVICES.map((service) => (
                  <div key={service} className="diagram-node">
                    {service}
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-foot">
              <span>JWT</span>
              <span>·</span>
              <span>Flyway</span>
              <span>·</span>
              <span>outbox</span>
              <span>·</span>
              <span>Docker</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
