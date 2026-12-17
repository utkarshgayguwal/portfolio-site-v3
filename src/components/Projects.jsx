import { useMemo, useState } from "react";
import { projects } from "../data/data";
import Section from "./Section";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";

const filters = [
  { key: "all", label: "All" },
  { key: "client", label: "Client work" },
  { key: "personal", label: "Personal & OSS" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const list = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.type === filter)),
    [filter]
  );

  return (
    <Section id="projects" eyebrow="projects" title="Things I've built"
      subtitle="Production platforms for banks and institutions, plus side projects and open-source tools."
      className="bg-white/60 dark:bg-ink-900/40">
      <div className="mb-8 flex flex-wrap gap-2" role="tablist">
        {filters.map((f) => (
          <button key={f.key} role="tab" aria-selected={filter === f.key} onClick={() => setFilter(f.key)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === f.key
              ? "bg-brand-600 text-white shadow-md shadow-brand-600/25"
              : "border border-slate-200 text-slate-600 hover:border-brand-400 dark:border-white/10 dark:text-slate-300"}`}>
            {f.label}
            <span className="ml-1.5 opacity-60">
              {f.key === "all" ? projects.length : projects.filter((p) => p.type === f.key).length}
            </span>
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 80} className="h-full">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
