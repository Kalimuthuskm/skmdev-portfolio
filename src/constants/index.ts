import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  reactjs,
  tailwind,
  git,
  docker,
  java,
  spring,
  postgresql,
  redis,
  rabbitmq,
  jooq,
  zha,
  gradwin,
  college,
  crawler,
  knowledge,
  storage,
  queue,
  auth,
  bakery,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "tech",
    title: "Tech",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Backend Development",
    icon: backend,
  },
  {
    title: "Data & Persistence",
    icon: web,
  },
  {
    title: "Distributed Systems",
    icon: mobile,
  },
  {
    title: "AI Applications",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "Java",
    category: "Backend",
    icon: java,
  },
  {
    name: "Spring Boot",
    category: "Backend",
    icon: spring,
  },
  {
    name: "PostgreSQL",
    category: "Data",
    icon: postgresql,
  },
  {
    name: "jOOQ",
    category: "Data",
    icon: jooq,
  },
  {
    name: "Redis",
    category: "Data",
    icon: redis,
  },
  {
    name: "RabbitMQ",
    category: "Messaging",
    icon: rabbitmq,
  },
  {
    name: "Docker",
    category: "Infrastructure",
    icon: docker,
  },
  {
    name: "React JS",
    category: "Frontend",
    icon: reactjs,
  },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: javascript,
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: tailwind,
  },
  {
    name: "git",
    category: "Tooling",
    icon: git,
  },
];

const experiences: TExperience[] = [
  {
    title: "Java Backend Developer",
    companyName: "Zha Technologies",
    icon: zha,
    iconBg: "#1B2333",
    date: "Current",
    points: [
      "Building backend services with Java and Spring Boot across REST APIs and data access.",
      "Working with PostgreSQL, jOOQ, Flyway and Redis on production-oriented systems.",
      "Implementing authentication, caching, messaging and distributed workflows.",
    ],
  },
  {
    title: "Java Intern",
    companyName: "Gradwin",
    icon: gradwin,
    iconBg: "#241B33",
    date: "2024",
    points: [
      "Built hands-on Java development experience in a working software team.",
      "Moved toward a focused backend engineering path.",
    ],
  },
  {
    title: "B.Sc. Computer Science",
    companyName: "CMS College of Science and Commerce",
    icon: college,
    iconBg: "#132A24",
    date: "2024",
    points: [
      "Built the academic foundation for software development and computer science.",
      "Continued self-directed learning in Java, databases and systems design.",
    ],
  },
];

const projects: TProject[] = [
  {
    name: "Web Crawler",
    description:
      "Spring Boot crawler using RabbitMQ and PostgreSQL. URL normalization, duplicate prevention, depth-limited discovery, bulk inserts, outbox events and asynchronous workers.",
    tags: [
      { name: "spring boot", color: "blue-text-gradient" },
      { name: "rabbitmq", color: "pink-text-gradient" },
      { name: "postgresql", color: "green-text-gradient" },
      { name: "jooq", color: "blue-text-gradient" },
    ],
    image: crawler,
    sourceCodeLink: "https://github.com/Kalimuthuskm",
  },
  {
    name: "Knowledge Base",
    description:
      "Tenant-aware knowledge base using PostgreSQL Row Level Security, Spring Security and type-safe jOOQ queries, with public article access and filtering.",
    tags: [
      { name: "postgresql", color: "green-text-gradient" },
      { name: "rls", color: "pink-text-gradient" },
      { name: "spring security", color: "blue-text-gradient" },
      { name: "jooq", color: "blue-text-gradient" },
    ],
    image: knowledge,
    sourceCodeLink: "https://github.com/Kalimuthuskm",
  },
  {
    name: "Cloud Storage",
    description:
      "Academic secure storage system exploring encrypted chunks, cloud storage, role-based access control and a Java + React application.",
    tags: [
      { name: "java", color: "blue-text-gradient" },
      { name: "aes", color: "green-text-gradient" },
      { name: "rbac", color: "pink-text-gradient" },
    ],
    image: storage,
    sourceCodeLink: "https://github.com/Kalimuthuskm",
  },
  {
    name: "Offline Queue ToDo",
    description:
      "Offline-first architecture experiment built around local tasks, an action queue and a synchronization service for eventual consistency.",
    tags: [
      { name: "sync", color: "green-text-gradient" },
      { name: "queue", color: "blue-text-gradient" },
      { name: "spring boot", color: "pink-text-gradient" },
    ],
    image: queue,
    sourceCodeLink: "https://github.com/Kalimuthuskm",
  },
  {
    name: "Magic Link Auth",
    description:
      "Passwordless authentication flow with expiring verification tokens, email delivery and secure verification endpoints.",
    tags: [
      { name: "spring boot", color: "blue-text-gradient" },
      { name: "auth", color: "pink-text-gradient" },
      { name: "email", color: "green-text-gradient" },
    ],
    image: auth,
    sourceCodeLink: "https://github.com/Kalimuthuskm",
  },
  {
    name: "SKM Bakery",
    description:
      "Responsive React website that gave me practical experience with components, responsive UI, navigation and deployment.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "vite", color: "green-text-gradient" },
      { name: "bootstrap", color: "pink-text-gradient" },
    ],
    image: bakery,
    sourceCodeLink: "https://github.com/Kalimuthuskm",
  },
];

export { services, technologies, experiences, projects };
