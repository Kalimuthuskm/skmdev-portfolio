import { Chip } from "./Chip";
import { revealDelay } from "../utils/reveal";

type Variant = "blue" | "green" | "violet";

const PROJECTS: ReadonlyArray<{
  category: string;
  title: string;
  desc: string;
  tags: ReadonlyArray<{ label: string; variant: Variant }>;
}> = [
  {
    category: "Distributed systems",
    title: "Web Crawler",
    desc: "Spring Boot crawler using Web Scraping Bee, RabbitMQ and PostgreSQL. URL normalization, duplicate prevention, depth-limited discovery, bulk inserts, outbox events and asynchronous workers.",
    tags: [
      { label: "Spring Boot", variant: "blue" },
      { label: "RabbitMQ", variant: "green" },
      { label: "jOOQ", variant: "blue" },
      { label: "PostgreSQL", variant: "blue" },
    ],
  },
  {
    category: "Multi-tenancy",
    title: "Knowledge Base",
    desc: "Tenant-aware knowledge base using PostgreSQL Row Level Security, Spring Security and type-safe jOOQ queries, with public article access and filtering.",
    tags: [
      { label: "RLS", variant: "blue" },
      { label: "Spring Security", variant: "blue" },
      { label: "jOOQ", variant: "blue" },
    ],
  },
  {
    category: "Security",
    title: "Cloud-of-Clouds Storage",
    desc: "Academic secure storage system exploring encrypted chunks, cloud storage, RBAC and a Java + React application.",
    tags: [
      { label: "Java", variant: "blue" },
      { label: "AES", variant: "violet" },
      { label: "RBAC", variant: "green" },
    ],
  },
  {
    category: "Reliability",
    title: "Offline Queue ToDo",
    desc: "Offline-first architecture experiment built around local tasks, an action queue and a synchronization service for eventual consistency.",
    tags: [
      { label: "Sync", variant: "green" },
      { label: "Queue", variant: "green" },
      { label: "Spring Boot", variant: "blue" },
    ],
  },
  {
    category: "Authentication",
    title: "Magic Link Auth",
    desc: "Passwordless authentication flow with expiring verification tokens, email delivery and secure verification endpoints.",
    tags: [
      { label: "Spring Boot", variant: "blue" },
      { label: "Auth", variant: "violet" },
      { label: "Email", variant: "green" },
    ],
  },
  {
    category: "Frontend",
    title: "SKM Bakery",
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
        <div className="section-head" data-reveal="up">
          <h2>
            Projects that taught me something <span className="accent">_</span>
          </h2>
          <p>
            I prefer projects where the engineering problem is more interesting
            than the framework.
          </p>
        </div>

        <div className="card-grid projects-grid">
          {PROJECTS.map((project, index) => (
            <article
              key={project.title}
              className="card"
              data-reveal="up"
              style={revealDelay(index * 60)}
            >
              <p className="card-kicker">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="card-spacer" />
              <div className="chips">
                {project.tags.map((tag) => (
                  <Chip key={tag.label} variant={tag.variant}>
                    {tag.label}
                  </Chip>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
