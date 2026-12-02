type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    tech: TSection;
    experience: TSection;
    works: Required<TSection>;
    focus: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Kalimuthu S — Java Backend Developer",
    fullName: "Kalimuthu S",
    email: "skm@skmdev.in",
  },
  hero: {
    name: "Kalimuthu",
    p: ["I build backend systems that stay", "correct under load."],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `I'm a Java backend developer at Zha Technologies. I build systems with
      Java and Spring Boot, and I care about what happens behind the API —
      databases, security, queues, transactions and distributed workflows.
      I'd rather understand the internals than memorize the abstraction, and I
      keep learning in public as I go.`,
    },
    tech: {
      p: "What I work with",
      h2: "Tech Stack.",
      content: `The tools I reach for on a backend build — a Java core, relational
      data, caching, messaging and enough frontend to ship something usable.`,
    },
    experience: {
      p: "What I have done so far",
      h2: "Work Experience.",
    },
    focus: {
      p: "Focus & mindset",
      h2: "How I keep growing.",
      content: `The areas I'm taking deeper right now, and the habits that got me
      here. I'd rather show how I learn than claim I already know everything.`,
    },
    works: {
      p: "My work",
      h2: "Projects.",
      content: `Six builds where the engineering problem mattered more than the
      framework — queues and workers, tenant isolation, encrypted storage,
      offline sync, passwordless auth and a responsive frontend. Each one
      taught me something I still use.`,
    },
  },
};
