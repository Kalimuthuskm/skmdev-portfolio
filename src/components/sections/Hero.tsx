import { motion } from "framer-motion";

import { styles } from "../../constants/styles";
import { ComputersCanvas } from "../canvas";
import { config } from "../../constants/config";

const Hero = () => {
  return (
    <section className={`relative mx-auto h-screen w-full`}>
      <div
        className={`absolute inset-0 top-[120px] mx-auto max-w-7xl ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        <div className="mt-5 flex flex-col items-center justify-center">
          <div className="h-5 w-5 rounded-full bg-[#8a5cf6]" />
          <div className="violet-gradient h-40 w-1 sm:h-80" />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className="text-[#8a5cf6]">{config.hero.name}</span>
          </h1>
          <p className={`${styles.heroSubText} text-white-100 mt-2`}>
            {config.hero.p[0]} <br className="hidden sm:block" />
            {config.hero.p[1]}
          </p>
        </div>
      </div>

      <ComputersCanvas />

      {/* The 3D workstation runs from lg up, so smaller screens get a terminal instead of empty space. */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 lg:hidden">
        <div className="border-white/10 bg-black-100/90 shadow-card mx-auto w-full max-w-sm overflow-hidden rounded-2xl border">
          <div className="border-white/10 flex items-center gap-2 border-b px-4 py-2.5">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            <span className="text-secondary ml-2 font-mono text-[10px] tracking-wide">
              skmdev — zsh
            </span>
          </div>
          <div className="space-y-1.5 px-4 py-4 font-mono text-[11px] leading-[1.6]">
            <p className="text-[#55d49a]">$ ./gradlew bootRun</p>
            <p className="text-secondary">&gt; Task :bootRun</p>
            <p className="text-white-100">Started SkmdevApplication in 1.84s</p>
            <p className="text-secondary">
              Tomcat started on <span className="text-[#69a7ff]">:8080</span>
            </p>
            <p className="text-secondary">
              GET <span className="text-white-100">/api/projects</span>{" "}
              <span className="text-[#55d49a]">200</span> 12ms
            </p>
          </div>
        </div>
      </div>

      <div className="xs:bottom-10 absolute bottom-32 flex w-full items-center justify-center">
        <a href="#about">
          <div className="border-secondary flex h-[64px] w-[35px] items-start justify-center rounded-3xl border-4 p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="bg-secondary mb-1 h-3 w-3 rounded-full"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
