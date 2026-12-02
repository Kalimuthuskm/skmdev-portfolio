import { Chip } from "./Chip";
import { revealDelay } from "../utils/reveal";

type Variant = "blue" | "green" | "violet";

const STACK_ITEMS: ReadonlyArray<{
  title: string;
  variant: Variant;
  chips: ReadonlyArray<string>;
}> = [
  {
    title: "Backend",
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
    title: "Data & Persistence",
    variant: "blue",
    chips: ["PostgreSQL", "SQL", "jOOQ", "Flyway", "Transactions"],
  },
  {
    title: "Messaging & Infra",
    variant: "green",
    chips: ["RabbitMQ", "Redis", "Docker", "Linux", "Nginx", "HTTPS"],
  },
  {
    title: "Frontend",
    variant: "violet",
    chips: ["React", "Vite", "JavaScript", "HTML", "CSS", "Bootstrap"],
  },
  {
    title: "AI",
    variant: "violet",
    chips: ["Spring AI", "LLM basics", "Embeddings", "RAG", "Vector search"],
  },
  {
    title: "Engineering",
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
        <div className="section-head" data-reveal="up">
          <h2>
            Tools I use to build systems <span className="accent">_</span>
          </h2>
          <p>
            Kept intentionally separated by area — backend, frontend and AI — so
            the focus stays clear.
          </p>
        </div>

        <div className="hairline-grid">
          {STACK_ITEMS.map((item, index) => (
            <div
              key={item.title}
              className="hairline-cell"
              data-reveal="up"
              style={revealDelay(index * 70)}
            >
              <h3 className="cell-title">{item.title}</h3>
              <div className="chips">
                {item.chips.map((chip) => (
                  <Chip key={chip} variant={item.variant}>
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
