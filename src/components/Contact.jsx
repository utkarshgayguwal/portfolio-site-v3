import { contact, personal } from "../data/data";
import Reveal from "./Reveal";
import Icon from "./Icon";

export default function Contact() {
  const items = [
    { icon: "mail", label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: "phone", label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
    { icon: "pin", label: "Location", value: personal.location },
  ];
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-violet-700 p-5 text-white sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <div className="min-w-0">
              <p className="mb-3 font-mono text-sm text-brand-200">// contact</p>
              <h2 className="text-2xl font-bold !text-white sm:text-4xl">{contact.heading}</h2>
              <p className="mt-4 max-w-md text-brand-100">{contact.text}</p>
              <a href={`mailto:${personal.email}`}
                className="btn mt-8 bg-white text-brand-700 shadow-lg hover:bg-brand-50">
                Say hello <Icon name="arrow" className="h-4 w-4" />
              </a>
            </div>
            <div className="min-w-0 space-y-3">
              {items.map((it) => {
                const Inner = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-white/15">
                      <Icon name={it.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wide text-brand-200">{it.label}</span>
                      <span className="block break-words text-[13px] font-medium sm:text-base [overflow-wrap:anywhere]">{it.value}</span>
                    </span>
                  </>
                );
                const cls = "flex items-center gap-3 rounded-2xl bg-white/10 p-3 sm:gap-4 sm:p-4 backdrop-blur transition hover:bg-white/15";
                return it.href
                  ? <a key={it.label} href={it.href} className={cls}>{Inner}</a>
                  : <div key={it.label} className={cls}>{Inner}</div>;
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
