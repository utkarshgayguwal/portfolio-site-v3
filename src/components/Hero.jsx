import { personal } from "../data/data";
import useTypewriter from "../hooks/useTypewriter";
import SocialLinks from "./SocialLinks";
import Icon from "./Icon";

export default function Hero() {
  const role = useTypewriter(personal.roles);
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 lg:min-h-screen lg:pb-28 lg:flex lg:items-center">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-brand-500/20 blur-3xl dark:bg-brand-500/15" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <span className="chip mb-6 gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {personal.availability}
          </span>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I'm <span className="bg-gradient-to-r from-brand-500 to-violet-500 bg-clip-text text-transparent">{personal.name}</span>
          </h1>

          <p className="mt-4 h-8 font-mono text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
            <span className="text-brand-500">&gt; </span>{role}
            <span className="ml-0.5 inline-block w-2 animate-blink text-brand-500">|</span>
          </p>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg lg:mx-0">{personal.tagline}</p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a href="#projects" className="btn-primary w-full sm:w-auto">
              View my work <Icon name="arrow" className="h-4 w-4" />
            </a>
            {personal.resumes.map((r) => (
              <a key={r.file} href={r.file} download className="btn-ghost w-full sm:w-auto">
                <Icon name="download" className="h-4 w-4" /> {r.label}
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <SocialLinks />
            <span className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
              <Icon name="pin" className="h-4 w-4" /> {personal.location}
            </span>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative animate-float">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-500 to-violet-500 opacity-30 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/60 shadow-2xl dark:border-white/10">
              <img src={personal.photo} alt={personal.name}
                className="h-72 w-60 object-cover object-top sm:h-96 sm:w-80" />
            </div>
            <div className="card absolute -bottom-5 -left-6 hidden px-4 py-3 shadow-xl sm:block">
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">stack</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Laravel · Django · FastAPI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
