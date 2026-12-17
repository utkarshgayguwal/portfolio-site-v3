import { useEffect, useState } from "react";
import { navLinks, personal } from "../data/data";
import useTheme from "../hooks/useTheme";
import useActiveSection from "../hooks/useActiveSection";
import ThemeToggle from "./ThemeToggle";
import Icon from "./Icon";

const ids = navLinks.map((l) => l.href.slice(1));

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
      scrolled || open
        ? "border-b border-slate-200/80 bg-white/80 backdrop-blur-lg dark:border-white/10 dark:bg-ink-950/80"
        : "border-b border-transparent"}`}>
      <nav className="container-x flex h-16 items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-sm text-white">{personal.initials}</span>
          <span className="hidden sm:inline">{personal.firstName}<span className="text-brand-500">.</span></span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a href={l.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${isActive
                    ? "text-brand-600 dark:text-brand-300"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`}>
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={toggle} />
          <button onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 dark:text-slate-200 md:hidden">
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`overflow-hidden transition-[max-height] duration-300 md:hidden ${open ? "max-h-96" : "max-h-0"}`}>
        <ul className="container-x flex flex-col gap-1 pb-5">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-3 text-base font-medium ${active === l.href.slice(1)
                  ? "bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300"
                  : "text-slate-700 dark:text-slate-300"}`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
