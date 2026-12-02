import { revealDelay } from "../utils/reveal";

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

export function Mindset() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head" data-reveal="up">
          <h2>
            Trust the process <span className="accent">_</span>
          </h2>
          <p>
            I don't want the site to say I already know everything. I want it to
            show how I learn and keep improving.
          </p>
        </div>

        <div className="mindset-grid">
          {MINDSET_ITEMS.map((item, index) => (
            <div
              key={item.title}
              className="mindset-cell"
              data-reveal="up"
              style={revealDelay(index * 70)}
            >
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
