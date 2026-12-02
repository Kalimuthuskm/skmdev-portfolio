import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";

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

const MINDSET_ITEMS = [
  {
    title: "Trust my process",
    desc: "Break difficult topics down, work through them one step at a time, and keep showing up.",
  },
  {
    title: "Keep growing myself",
    desc: "Every project, bug, review and difficult concept is another opportunity to improve.",
  },
  {
    title: "Keep learning",
    desc: "Java, Spring, databases, distributed systems and AI are areas I want to keep exploring.",
  },
  {
    title: "Understand, don't memorize",
    desc: "I like learning the internals behind the abstractions and then proving the understanding through code.",
  },
] as const;

const Focus = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.focus} />

      <p className="text-secondary mt-4 max-w-2xl text-[15px] leading-[26px] sm:text-[16px]">
        {config.sections.focus.content}
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {FOCUS_ITEMS.map((item, index) => (
          <motion.article
            key={item.title}
            variants={fadeIn("up", "spring", index * 0.1, 0.75)}
            className="bg-black-100 rounded-2xl border border-white/[0.06] p-7"
          >
            <h3 className="text-[19px] font-bold text-white">{item.title}</h3>
            <p className="text-secondary mt-3 text-[15px] leading-[26px]">
              {item.desc}
            </p>
          </motion.article>
        ))}
      </div>

      <div className="mt-16 flex flex-col">
        {MINDSET_ITEMS.map((item, index) => (
          <motion.div
            key={item.title}
            variants={fadeIn("up", "spring", index * 0.1, 0.75)}
            className="grid gap-2 border-t border-white/10 py-6 sm:grid-cols-[220px_1fr] sm:gap-8"
          >
            <h3 className="text-[16px] font-bold text-white">{item.title}</h3>
            <p className="text-secondary text-[15px] leading-[26px]">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Focus, "focus");
