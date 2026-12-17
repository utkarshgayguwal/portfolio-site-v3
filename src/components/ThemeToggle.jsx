import Icon from "./Icon";

export default function ThemeToggle({ theme, onToggle }) {
  const dark = theme === "dark";
  return (
    <button
      onClick={onToggle}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
      title={`Switch to ${dark ? "light" : "dark"} mode`}
      className="relative flex h-9 w-16 items-center rounded-full border border-slate-300 bg-slate-100 p-1 transition-colors
                 dark:border-white/15 dark:bg-ink-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
    >
      <Icon name="sun" className="absolute left-2 h-4 w-4 text-amber-500" />
      <Icon name="moon" className="absolute right-2 h-4 w-4 text-brand-300" />
      <span
        className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300
                    dark:bg-brand-500 ${dark ? "translate-x-7" : "translate-x-0"}`}
      >
        <Icon name={dark ? "moon" : "sun"} className={`h-4 w-4 ${dark ? "text-white" : "text-amber-500"}`} />
      </span>
    </button>
  );
}
