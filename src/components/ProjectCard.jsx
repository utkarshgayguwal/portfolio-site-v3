import Icon from "./Icon";

const host = (url) => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url; } };

export default function ProjectCard({ project }) {
  const { title, type, description, highlights, tech, live, github, accent } = project;
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/10">
      {/* Browser-style header */}
      <div className={`relative h-36 bg-gradient-to-br ${accent} p-4`}>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/50" />
          <span className="ml-2 truncate rounded-md bg-black/20 px-2 py-0.5 font-mono text-[11px] text-white/90">
            {live ? host(live) : github ? host(github) + "/…" : title}
          </span>
        </div>
        <p className="absolute bottom-4 left-4 right-4 font-display text-2xl font-bold leading-tight text-white drop-shadow-sm">
          {title}
        </p>
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-800">
          {type === "client" ? "Client" : "Personal"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm leading-relaxed">{description}</p>
        <ul className="mt-4 space-y-1.5">
          {highlights.map((h) => (
            <li key={h} className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200">
              <Icon name="check" className="h-4 w-4 text-emerald-500" /> {h}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {tech.map((t) => <span key={t} className="chip font-mono text-[11px]">{t}</span>)}
        </div>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {live && (
            <a href={live} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">
              Visit site <Icon name="external" className="h-4 w-4" />
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300">
              <Icon name="github" className="h-4 w-4" /> Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
