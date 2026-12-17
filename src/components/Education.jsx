import { education, certifications } from "../data/data";
import Section from "./Section";
import Reveal from "./Reveal";
import Icon from "./Icon";

export default function Education() {
  return (
    <Section id="education" eyebrow="education" title="Education & certifications">
      <div className="grid gap-6 lg:grid-cols-2">
        {education.map((e) => (
          <Reveal key={e.degree} className="card flex gap-5 p-6 sm:p-8">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Icon name="cap" className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-lg font-semibold">{e.degree}</h3>
              <p className="mt-1">{e.school}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="chip font-mono">{e.period}</span>
                <span className="chip">{e.score}</span>
              </div>
            </div>
          </Reveal>
        ))}
        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={i * 60} className="card flex items-start gap-3 p-5">
              <Icon name="award" className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{c.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{c.issuer}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
