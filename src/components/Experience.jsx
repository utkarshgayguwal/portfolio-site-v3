import { experience } from "../data/data";
import Section from "./Section";
import Reveal from "./Reveal";
import Icon from "./Icon";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="experience" title="Where I've worked">
      <ol className="relative space-y-10 border-l border-slate-200 pl-6 dark:border-white/10 sm:pl-10">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.role + job.period} delay={i * 80} className="relative">
            <span className="absolute -left-[37px] top-1 flex h-6 w-6 items-center justify-center rounded-full border-4 border-slate-50 bg-brand-600 text-white dark:border-ink-950 sm:-left-[53px]">
              <Icon name="briefcase" className="h-3 w-3" strokeWidth={2.5} />
            </span>
            <div className="card p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold sm:text-xl">{job.role}</h3>
                  <p className="mt-1 text-sm">
                    <span className="font-medium text-brand-600 dark:text-brand-400">{job.company}</span>
                    <span className="text-slate-400"> · {job.location}</span>
                  </p>
                </div>
                <span className="chip shrink-0 self-start font-mono">{job.period}</span>
              </div>
              <ul className="mt-5 space-y-3">
                {job.points.map((p, j) => (
                  <li key={j} className="flex gap-3 text-sm leading-relaxed sm:text-base">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.stack.map((t) => <span key={t} className="chip font-mono">{t}</span>)}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
