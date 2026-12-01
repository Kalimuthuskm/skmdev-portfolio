const EXPERIENCES = [
  {
    year: "Now",
    title: "Java Backend Developer · Zha Technologies",
    meta: "Java / Spring Boot / PostgreSQL / Redis / RabbitMQ / jOOQ / Flyway / Docker",
    desc: "Working on backend development and deepening practical experience in REST APIs, data access, authentication, caching, messaging and production-oriented system design.",
  },
  {
    year: "2024",
    title: "Java Internship · Gradwin",
    meta: "Early software development experience",
    desc: "Started building hands-on Java development experience and moved toward a focused backend engineering path.",
  },
  {
    year: "2024",
    title: "B.Sc. Computer Science",
    meta: "CMS College of Science and Commerce · Bharathiar University",
    desc: "Built the academic foundation that led into software development and increasingly practical self-directed learning.",
  },
] as const;

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Career</p>
            <h2 className="h2">A career still being written</h2>
          </div>
          <p className="section-sub">
            What I am doing now, and the foundations that led here.
          </p>
        </div>

        <div className="rows">
          {EXPERIENCES.map((exp) => (
            <article key={exp.title} className="exp-row">
              <p className="exp-year">{exp.year}</p>
              <div>
                <h3>{exp.title}</h3>
                <p className="exp-meta">{exp.meta}</p>
                <p>{exp.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
