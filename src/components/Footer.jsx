import { nav, social, contact, profile } from "../data/site";
import { goTo } from "./Nav";

export function Footer() {
  const link = (n) => (
    <li key={n.id}>
      <a
        href={`#${n.id}`}
        onClick={(e) => {
          e.preventDefault();
          goTo(n.id);
        }}
        className="text-sm text-(--color-canvas)/75 hover:text-(--color-canvas)"
      >
        {n.label}
      </a>
    </li>
  );
  return (
    <footer className="relative overflow-hidden bg-(--color-ink) text-(--color-canvas)">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <p className="font-display text-2xl font-medium">{profile.name}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-(--color-canvas)/60">
              B.Tech Computer Science student learning, building projects and improving one step at a time.
            </p>
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] text-(--color-canvas)/40">EXPLORE</p>
            <ul className="mt-4 space-y-3">{nav.slice(0, 5).map(link)}</ul>
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] text-(--color-canvas)/40">MORE</p>
            <ul className="mt-4 space-y-3">{nav.slice(5).map(link)}</ul>
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] text-(--color-canvas)/40">GET IN TOUCH</p>
            {profile.email && <a href={`mailto:${profile.email}`} className="mt-4 block text-sm text-(--color-canvas)/60 hover:text-(--color-canvas)">{profile.email}</a>}
            {profile.phone && <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" className="mt-2 block text-sm text-(--color-canvas)/60 hover:text-(--color-canvas)">{profile.phone} — WhatsApp</a>}
            <p className="mt-2 text-sm text-(--color-canvas)/60">{contact.location}</p>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-(--color-canvas)/15 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-(--color-canvas)/40">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <div className="flex gap-5">
            {social.filter((s) => s.href && s.href !== "https://www.linkedin.com/").map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="text-xs tracking-wide text-(--color-canvas)/60 hover:text-(--color-canvas)">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
