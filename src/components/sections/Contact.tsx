import { motion } from "framer-motion";

import { EarthCanvas } from "../canvas";
import { SectionWrapper } from "../../hoc";
import { slideIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";

const CONTACT_LINKS = [
  {
    label: "LinkedIn",
    value: "in/kalimuthus",
    href: "https://www.linkedin.com/in/kalimuthus/",
  },
  {
    label: "GitHub",
    value: "Kalimuthuskm",
    href: "https://github.com/Kalimuthuskm",
  },
  {
    label: "Reddit",
    value: "Kalimuthu_S",
    href: "https://www.reddit.com/user/Kalimuthu_S",
  },
] as const;

const Contact = () => {
  return (
    <div className="flex flex-col-reverse gap-10 overflow-x-clip xl:mt-12 xl:flex-row">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="bg-black-100 flex-[0.75] rounded-2xl p-8"
      >
        <Header useMotion={false} {...config.contact} />

        <p className="text-secondary mt-4 max-w-md text-[16px] leading-[28px]">
          If you're building backend systems, learning something difficult, or
          have an interesting engineering problem, feel free to reach out.
        </p>

        <a
          href={`mailto:${config.html.email}`}
          className="bg-tertiary shadow-primary mt-8 inline-flex items-center gap-3 rounded-xl px-6 py-3 font-bold text-white shadow-md"
        >
          <span className="text-secondary font-mono">@</span>
          {config.html.email}
        </a>

        <div className="mt-8 flex flex-col">
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-t border-white/10 py-4 text-[15px] text-white-100 transition-colors hover:text-white"
            >
              <span className="font-medium">{link.label}</span>
              <span className="text-secondary flex items-center gap-2 text-[14px]">
                {link.value}
                <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </span>
            </a>
          ))}
        </div>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="h-[350px] md:h-[550px] xl:h-auto xl:flex-1"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
