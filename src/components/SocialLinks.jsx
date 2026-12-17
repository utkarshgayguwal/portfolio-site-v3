import Icon from "./Icon";
import { socials } from "../data/data";

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socials.map((s) => (
        <a key={s.name} href={s.url} target={s.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
          aria-label={s.name}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition
                     hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-600
                     dark:border-white/10 dark:text-slate-300 dark:hover:border-brand-400 dark:hover:text-brand-300">
          <Icon name={s.icon} className="h-[18px] w-[18px]" />
        </a>
      ))}
    </div>
  );
}
