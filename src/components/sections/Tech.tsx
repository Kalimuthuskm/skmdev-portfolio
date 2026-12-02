import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import type { TTechnology } from "../../types";

/*
 * Three stack layouts live here. `tiles` is the default; open the page with
 * ?tech=marquee or ?tech=lanes to preview the other two without a rebuild.
 */
type TechPattern = "tiles" | "marquee" | "lanes";

const DEFAULT_PATTERN: TechPattern = "lanes";
const PATTERNS: TechPattern[] = ["tiles", "marquee", "lanes"];

const resolvePattern = (): TechPattern => {
  if (typeof window === "undefined") return DEFAULT_PATTERN;
  const requested = new URLSearchParams(window.location.search).get("tech");
  return PATTERNS.includes(requested as TechPattern)
    ? (requested as TechPattern)
    : DEFAULT_PATTERN;
};

const LANES = [
  { label: "Backend", categories: ["Backend"] },
  { label: "Data & cache", categories: ["Data"] },
  { label: "Messaging & infra", categories: ["Messaging", "Infrastructure"] },
  { label: "Frontend & tooling", categories: ["Frontend", "Tooling"] },
] as const;

const TechMark = ({
  tech,
  small = false,
}: {
  tech: TTechnology;
  small?: boolean;
}) => (
  <img
    src={tech.icon}
    alt=""
    aria-hidden
    className={`${small ? "h-5 w-5" : "h-6 w-6"} object-contain`}
  />
);

/* 1. Tiles — logo tile + name + category in a responsive card grid. */
const Tiles = () => (
  <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
    {technologies.map((tech, index) => (
      <motion.div
        key={tech.name}
        variants={fadeIn("up", "spring", index * 0.04, 0.6)}
        className="bg-black-100 flex flex-col items-start gap-3 rounded-2xl border border-white/[0.06] p-4 sm:flex-row sm:items-center sm:gap-4"
      >
        <span className="bg-white/[0.04] flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
          <TechMark tech={tech} />
        </span>
        <span className="min-w-0">
          <span className="block text-[14px] font-semibold text-white sm:truncate sm:text-[15px]">
            {tech.name}
          </span>
          <span className="text-secondary font-mono text-[10px] uppercase tracking-[0.14em]">
            {tech.category}
          </span>
        </span>
      </motion.div>
    ))}
  </div>
);

/* 2. Marquee — two counter-scrolling rows of logo chips, faded at the edges. */
const Marquee = () => {
  const rows = [
    technologies.filter((_, index) => index % 2 === 0),
    technologies.filter((_, index) => index % 2 === 1),
  ];

  return (
    <div className="mt-12 space-y-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={`marquee-row overflow-hidden ${
            rowIndex === 1 ? "marquee-reverse" : ""
          }`}
        >
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex gap-3 pr-3"
                aria-hidden={copy > 0}
              >
                {row.map((tech) => (
                  <span
                    key={`${copy}-${tech.name}`}
                    className="bg-black-100 flex shrink-0 items-center gap-3 rounded-full border border-white/10 py-2.5 pl-3 pr-5"
                  >
                    <span className="bg-white/[0.04] flex h-8 w-8 items-center justify-center rounded-full">
                      <TechMark tech={tech} small />
                    </span>
                    <span className="text-[14px] font-medium text-white-100">
                      {tech.name}
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

/* 3. Lanes — grouped by discipline, label/value rhythm like the rest of the site. */
const Lanes = () => (
  <div className="mt-12">
    {LANES.map((lane, index) => {
      const items = technologies.filter((tech) =>
        (lane.categories as readonly string[]).includes(tech.category)
      );

      return (
        <motion.div
          key={lane.label}
          variants={fadeIn("up", "spring", index * 0.08, 0.6)}
          className="grid gap-4 border-t border-white/10 py-6 sm:grid-cols-[200px_1fr] sm:gap-8"
        >
          <div>
            <p className="text-secondary font-mono text-[11px] uppercase tracking-[0.16em]">
              {lane.label}
            </p>
            <p className="text-secondary/60 mt-1 font-mono text-[10px]">
              {String(items.length).padStart(2, "0")}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {items.map((tech) => (
              <span
                key={tech.name}
                className="bg-black-100 flex items-center gap-2.5 rounded-xl border border-white/[0.06] py-2 pl-2.5 pr-4"
              >
                <span className="bg-white/[0.04] flex h-7 w-7 items-center justify-center rounded-lg">
                  <TechMark tech={tech} small />
                </span>
                <span className="text-[14px] font-medium text-white-100">
                  {tech.name}
                </span>
              </span>
            ))}
          </div>
        </motion.div>
      );
    })}
    <div className="border-t border-white/10" />
  </div>
);

const Tech = () => {
  const pattern = resolvePattern();

  return (
    <>
      <Header useMotion={true} {...config.sections.tech} />

      <p className="text-secondary mt-4 max-w-2xl text-[15px] leading-[26px] sm:text-[16px]">
        {config.sections.tech.content}
      </p>

      {pattern === "tiles" && <Tiles />}
      {pattern === "marquee" && <Marquee />}
      {pattern === "lanes" && <Lanes />}
    </>
  );
};

export default SectionWrapper(Tech, "tech");
