import { revealDelay } from "../utils/reveal";

const EXPERIENCES = [
  {
    title: "Java Backend Developer · Zha Technologies",
    meta: "Current · Java / Spring Boot / PostgreSQL / Redis / RabbitMQ / jOOQ / Flyway / Docker",
    desc: "Working on backend development and deepening practical experience in REST APIs, data access, authentication, caching, messaging and production-oriented system design.",
  },
  {
    title: "Java Internship · Gradwin",
    meta: "2024 · Early software development experience",
    desc: "Started building hands-on Java development experience and moved toward a focused backend engineering path.",
  },
  {
    title: "B.Sc. Computer Science",
    meta: "2024 · CMS College of Science and Commerce · Bharathiar University",
    desc: "Built the academic foundation that led into software development and increasingly practical self-directed learning.",
  },
] as const;

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <div className="section-head" data-reveal="up">
          <h2>
            A career still being written <span className="accent">_</span>
          </h2>
          <p>
            The timeline is intentionally simple: what I am doing now and the
            foundations that led here.
          </p>
        </div>

        <div className="timeline">
          {EXPERIENCES.map((exp, index) => (
            <article
              key={exp.title}
              className="timeline-item"
              data-reveal="up"
              style={revealDelay(index * 90)}
            >
              <h3>{exp.title}</h3>
              <p className="timeline-meta">{exp.meta}</p>
              <p>{exp.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
