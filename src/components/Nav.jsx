import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "../data/site";
import { MagneticButton } from "./MagneticButton";

export function goTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let cur = "home";
      for (const n of nav) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top <= 140) cur = n.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const click = (e, id) => {
    e.preventDefault();
    setOpen(false);
    goTo(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-(--color-canvas)/90 backdrop-blur-md shadow-[0_1px_0_0_var(--color-line)]" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <a href="#home" onClick={(e) => click(e, "home")} className="font-display text-xl font-medium tracking-tight">
          {profile.name}
        </a>

        <div className="hidden items-center gap-6 xl:flex">
          {nav.slice(1, 9).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => click(e, item.id)}
              className={`text-[13px] tracking-wide transition-colors hover:text-(--color-accent) ${
                active === item.id ? "text-(--color-accent)" : "text-(--color-ink-soft)"
              }`}
            >
              {item.label.toUpperCase()}
            </a>
          ))}
        </div>

        <div className="hidden xl:block">
          <MagneticButton
            onClick={() => goTo("contact")}
            className="rounded-full bg-(--color-ink) px-6 py-3 text-sm font-medium text-(--color-canvas) transition-colors hover:bg-(--color-accent) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:ring-offset-2"
          >
            Contact me
          </MagneticButton>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="rounded-full p-2 text-(--color-ink) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent) xl:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-(--color-line) bg-(--color-canvas) px-6 py-6 xl:hidden">
          <div className="flex flex-col gap-5">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => click(e, item.id)}
                className={`text-base ${active === item.id ? "text-(--color-accent)" : "text-(--color-ink)"}`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => click(e, "contact")}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-(--color-ink) px-6 py-3 text-sm font-medium text-(--color-canvas)"
            >
              Contact me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
