import { Chip } from "./Chip";
import { WorkVisual, type WorkVisualKind } from "./WorkVisual";

type Variant = "blue" | "green" | "violet";

const PROJECTS: ReadonlyArray<{
  kind: WorkVisualKind;
  category: string;
  title: string;
  lead: string;
  desc: string;
  tags: ReadonlyArray<{ label: string; variant: Variant }>;
}> = [
  {
    kind: "crawler",
    category: "Distributed systems",
    title: "Web Crawler",
    lead: "Depth-limited discovery with idempotent workers.",
    desc: "Spring Boot crawler using Web Scraping Bee, RabbitMQ and PostgreSQL. URL normalization, duplicate prevention, bulk inserts, outbox events and asynchronous workers keep the crawl consistent under load.",
    tags: [
      { label: "Spring Boot", variant: "blue" },
      { label: "RabbitMQ", variant: "green" },
      { label: "jOOQ", variant: "blue" },
      { label: "PostgreSQL", variant: "blue" },
    ],
  },
  {
    kind: "knowledge",
    category: "Multi-tenancy",
    title: "Knowledge Base",
    lead: "Tenant isolation enforced at the database, not the ORM.",
    desc: "Tenant-aware knowledge base using PostgreSQL Row Level Security, Spring Security and type-safe jOOQ queries, with public article access and filtering.",
    tags: [
      { label: "RLS", variant: "blue" },
      { label: "Spring Security", variant: "blue" },
      { label: "jOOQ", variant: "blue" },
    ],
  },
  {
    kind: "storage",
    category: "Security",
    title: "Cloud-of-Clouds Storage",
    lead: "Encrypted chunks with role-based access.",
    desc: "Academic secure storage system exploring encrypted chunks, cloud storage, RBAC and a Java + React application.",
    tags: [
      { label: "Java", variant: "blue" },
      { label: "AES", variant: "violet" },
      { label: "RBAC", variant: "green" },
    ],
  },
  {
    kind: "queue",
    category: "Reliability",
    title: "Offline Queue ToDo",
    lead: "Local-first tasks that sync when the network returns.",
    desc: "Offline-first architecture experiment built around local tasks, an action queue and a synchronization service for eventual consistency.",
    tags: [
      { label: "Sync", variant: "green" },
      { label: "Queue", variant: "green" },
      { label: "Spring Boot", variant: "blue" },
    ],
  },
  {
    kind: "auth",
    category: "Authentication",
    title: "Magic Link Auth",
    lead: "Passwordless auth with short-lived tokens.",
    desc: "Passwordless authentication flow with expiring verification tokens, email delivery and secure verification endpoints.",
    tags: [
      { label: "Spring Boot", variant: "blue" },
      { label: "Auth", variant: "violet" },
      { label: "Email", variant: "green" },
    ],
  },
  {
    kind: "frontend",
    category: "Frontend",
    title: "SKM Bakery",
    lead: "A responsive React site built end to end.",
    desc: "Responsive React website that gave me practical experience with components, responsive UI, navigation and deployment.",
    tags: [
      { label: "React", variant: "violet" },
      { label: "Vite", variant: "violet" },
      { label: "Bootstrap", variant: "violet" },
    ],
  },
];

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow">A selection</p>
            <h2 className="h2">Selected work</h2>
          </div>
          <p className="section-sub">
            Six builds where the engineering problem mattered more than the
            framework.
          </p>
        </div>

        <div className="work-list">
          {PROJECTS.map((project, index) => (
            <article
              key={project.title}
              className={index % 2 === 1 ? "work-row flip" : "work-row"}
            >
              <WorkVisual kind={project.kind} />

              <div>
                <p className="work-index">
                  {String(index + 1).padStart(2, "0")} / 06
                </p>
                <p className="work-tags">
                  <span>{project.category}</span>
                </p>
                <h3>{project.title}</h3>
                <p className="work-lead">{project.lead}</p>
                <p className="work-desc">{project.desc}</p>
                <div className="work-meta">
                  {project.tags.map((tag) => (
                    <Chip key={tag.label} variant={tag.variant}>
                      {tag.label}
                    </Chip>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
