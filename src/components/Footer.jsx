import { personal } from "../data/data";
import SocialLinks from "./SocialLinks";
import Icon from "./Icon";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 dark:border-white/10">
      <div className="container-x flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} {personal.name}. Built with React & Tailwind.
        </p>
        <div className="flex items-center gap-3">
          <SocialLinks />
          <a href="#home" aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white transition hover:bg-brand-700">
            <Icon name="arrowUp" className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
