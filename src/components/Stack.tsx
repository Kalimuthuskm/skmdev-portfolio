import { Chip } from "./Chip";

type Variant = "blue" | "green" | "violet";

const STACK_ROWS: ReadonlyArray<{
  label: string;
  variant: Variant;
  chips: ReadonlyArray<string>;
}> = [
  {
    label: "Backend",
    variant: "blue",
    chips: [
      "Java 21",
      "Spring Boot",
      "REST APIs",
      "Spring Security",
      "JWT",
      "OAuth2",
    ],
  },
  {
    label: "Data & Persistence",
    variant: "blue",
    chips: ["PostgreSQL", "SQL", "jOOQ", "Flyway", "Transactions"],
  },
  {
    label: "Messaging & Infrastructure",
    variant: "green",
    chips: ["RabbitMQ", "Redis", "Docker", "Linux", "Nginx", "HTTPS"],
  },
  {
    label: "Frontend",
    variant: "violet",
    chips: ["React", "Vite", "JavaScript", "HTML", "CSS", "Bootstrap"],
  },
  {
    label: "AI",
    variant: "violet",
    chips: ["Spring AI", "LLM basics", "Embeddings", "RAG", "Vector search"],
  },
  {
    label: "Engineering",
    variant: "green",
    chips: [
      "Distributed workflows",
      "Concurrency",
      "Security",
      "Failure handling",
    ],
  },
];

export function Stack() {
  return (
    <section id="stack" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">Engineering stack</p>
            <h2 className="h2">What I build with</h2>
          </div>
          <p className="section-sub">
            Separated by area — backend, data, infrastructure, frontend and AI —
            so the focus stays clear.
          </p>
        </div>

        <div className="rows">
          {STACK_ROWS.map((row) => (
            <div className="row" key={row.label}>
              <p className="row-label">{row.label}</p>
              <div className="chips">
                {row.chips.map((chip) => (
                  <Chip key={chip} variant={row.variant}>
                    {chip}
                  </Chip>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
