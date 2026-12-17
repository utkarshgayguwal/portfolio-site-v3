import { skills } from "../data/data";
import Section from "./Section";
import Reveal from "./Reveal";
import Icon from "./Icon";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="skills" title="Tools I work with"
      subtitle="From API design and data modelling to containers, pipelines and tests."
      className="bg-white/60 dark:bg-ink-900/40">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal key={g.category} delay={(i % 4) * 70}
            className="card group p-6 transition hover:-translate-y-1 hover:border-brand-400/60 hover:shadow-xl hover:shadow-brand-500/5">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition
                               group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/10 dark:text-brand-300">
                <Icon name={g.icon} />
              </span>
              <h3 className="text-base font-semibold">{g.category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => <span key={s} className="chip">{s}</span>)}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
