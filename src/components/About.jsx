import { about } from "../data/data";
import Section from "./Section";
import Reveal from "./Reveal";

export default function About() {
  return (
    <Section id="about" eyebrow="about me" title="Backend engineer who ships end to end">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-base leading-relaxed sm:text-lg">
          {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </Reveal>
        <div className="grid grid-cols-2 gap-4 self-start">
          {about.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="card p-5 sm:p-6">
              <p className="font-display text-3xl font-bold text-brand-600 dark:text-brand-400 sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
