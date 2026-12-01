const FOCUS_ITEMS = [
  {
    title: "Spring & Java Internals",
    desc: "IoC, BeanFactory, ApplicationContext, bean lifecycle, filters, authentication and JVM/concurrency concepts.",
  },
  {
    title: "Data & Persistence",
    desc: "PostgreSQL, jOOQ, SQL generation, transactions, query design, RLS and reducing database workload.",
  },
  {
    title: "Distributed Systems",
    desc: "RabbitMQ, outbox patterns, workers, idempotency, retries, concurrency and failure handling.",
  },
  {
    title: "AI Application Development",
    desc: "Spring AI, LLM fundamentals, prompts, context, embeddings, RAG and vector search in Java applications.",
  },
] as const;

export function Focus() {
  return (
    <section id="focus" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>
            What I'm learning deeper <span className="accent">_</span>
          </h2>
          <p>
            My learning is driven by real engineering problems and the questions
            underneath them.
          </p>
        </div>

        <div className="card-grid focus-grid">
          {FOCUS_ITEMS.map((item) => (
            <article key={item.title} className="card">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
