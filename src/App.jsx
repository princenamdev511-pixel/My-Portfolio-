import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  Phone,
  GraduationCap,
  Award,
  Briefcase,
  Trophy,
  FileText,
  Check,
} from "lucide-react";
import { initLenis, gsap } from "./lib/lenis";
import { Nav, goTo } from "./components/Nav";
import { Footer } from "./components/Footer";
import { MagneticButton } from "./components/MagneticButton";
import { FloatingShapes } from "./components/FloatingShapes";
import { Reveal, RevealGroup, revealItem } from "./components/Reveal";
import { ContactForm } from "./components/ContactForm";
import {
  profile,
  techLogos,
  heroStats,
  stats,
  bio,
  skillGroups,
  projects,
  education,
  certifications,
  internships,
  achievements,
  contact,
  social,
  resumeHighlights,
} from "./data/site";

const easeOutExpo = [0.16, 1, 0.3, 1];
const eyebrow = "text-xs tracking-[0.2em] text-(--color-accent)";
const h2 = "mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl";
const btnDark =
  "inline-flex items-center gap-2 rounded-full bg-(--color-ink) px-7 py-3.5 text-sm font-medium text-(--color-canvas) transition-colors hover:bg-(--color-accent) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent) focus-visible:ring-offset-2";
const btnLine =
  "inline-flex items-center gap-2 rounded-full border border-(--color-line) px-7 py-3.5 text-sm font-medium transition-colors hover:border-(--color-accent) hover:text-(--color-accent) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)";

export default function App() {
  const heroImgRef = useRef(null);
  const [filter, setFilter] = useState("All");
  const cats = ["All", ...new Set(projects.map((p) => p.category))];
  const shown =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const lenis = initLenis();
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    const img = heroImgRef.current;
    if (!img) return;
    const tween = gsap.to(img, {
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: img,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <>
      <Nav />
      <main>
        {/* Home */}
        <section
          id="home"
          className="relative overflow-hidden px-6 pt-36 pb-24 lg:px-10 lg:pt-44"
        >
          <FloatingShapes />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: { staggerChildren: 0.1, delayChildren: 0.1 },
                },
              }}
            >
              <motion.p
                variants={revealItem}
                className="text-xs font-medium tracking-[0.25em] text-(--color-accent)"
              >
                B.TECH CSE · DEVELOPER · STUDENT
              </motion.p>
              <motion.h1
                variants={revealItem}
                className="mt-6 font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
              >
                {profile.headline}
              </motion.h1>
              <motion.p
                variants={revealItem}
                className="mt-6 max-w-md text-lg leading-relaxed text-(--color-ink-soft)"
              >
                {profile.intro}
              </motion.p>
              <motion.div
                variants={revealItem}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <MagneticButton
                  onClick={() => goTo("projects")}
                  className={btnDark}
                >
                  View my projects <ArrowRight size={16} />
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => goTo("contact")}
                  className={btnLine}
                >
                  Get in touch
                </button>
              </motion.div>
              <motion.div
                variants={revealItem}
                className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4"
              >
                {heroStats.map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-2xl font-medium">
                      {s.number}
                    </p>
                    <p className="text-xs text-(--color-ink-soft)">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <div className="relative">
              <div
                ref={heroImgRef}
                className="relative overflow-hidden rounded-[2rem] shadow-2xl"
              >
                <img
                  src="/img/profile%20pic.jpeg"
                  alt={`${profile.name} portfolio portrait`}
                  className="aspect-[2/3] w-full object-cover"
                  loading="eager"
                />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7, ease: easeOutExpo }}
                className="absolute -bottom-6 -left-6 rounded-2xl bg-(--color-canvas) p-5 shadow-xl ring-1 ring-(--color-line) sm:-left-10"
              >
                <p className="font-display text-xl font-medium">
                  {profile.cgpa}
                </p>
                <p className="text-xs text-(--color-ink-soft)">
                  {profile.college}
                </p>
              </motion.div>
            </div>
          </div>

          <Reveal delay={0.3} className="relative mt-24">
            <p className="text-center text-xs tracking-[0.2em] text-(--color-ink-soft)/70">
              TECHNOLOGIES I WORK WITH
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
              {techLogos.map((p) => (
                <span
                  key={p}
                  className="font-display text-lg text-(--color-ink-soft)/50"
                >
                  {p}
                </span>
              ))}
            </div>
          </Reveal>
        </section>

        {/* About */}
        <section
          id="about"
          className="relative bg-(--color-canvas-alt) px-6 py-24 lg:px-10"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <Reveal>
              <img
                src="/img/about-portrait.png"
                alt={`${profile.name} working at a desk`}
                className="aspect-[2/3] w-full rounded-[2rem] object-cover shadow-2xl"
                loading="lazy"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className={eyebrow}>ABOUT ME</p>
              <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
                Curious mind. Clean code. Turning ideas into Reality.
              </h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-(--color-ink-soft)">
                {bio.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4 text-sm text-(--color-ink-soft)">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} className="text-(--color-accent)" />{" "}
                  {contact.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <GraduationCap size={16} className="text-(--color-accent)" />{" "}
                  {profile.graduation}
                </span>
              </div>
              <button
                type="button"
                onClick={() => goTo("resume")}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-(--color-accent) hover:underline"
              >
                See my resume <ArrowUpRight size={15} />
              </button>
            </Reveal>
          </div>
        </section>

        {/* Stats */}
        <section className="px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className={`text-center ${eyebrow}`}>BY THE NUMBERS</p>
            </Reveal>
            <RevealGroup
              className="mt-10 grid grid-cols-2 gap-10 sm:grid-cols-4"
              stagger={0.1}
            >
              {stats.map((a) => (
                <motion.div
                  variants={revealItem}
                  key={a.label}
                  className="border-l-2 border-(--color-line) pl-5"
                >
                  <p className="font-display text-4xl font-medium text-(--color-accent) sm:text-5xl">
                    {a.number}
                  </p>
                  <p className="mt-2 text-sm leading-snug text-(--color-ink-soft)">
                    {a.label}
                  </p>
                </motion.div>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="bg-(--color-ink) px-6 py-24 text-(--color-canvas) lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="text-xs tracking-[0.2em] text-(--color-gold)">
                TECHNICAL SKILLS
              </p>
              <h2 className={h2}>The tools I build with.</h2>
            </Reveal>
            <RevealGroup
              className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
              stagger={0.08}
            >
              {skillGroups.map((g) => {
                const Icon = Icons[g.icon];
                return (
                  <motion.div
                    variants={revealItem}
                    key={g.title}
                    className="rounded-3xl border border-(--color-canvas)/15 p-8"
                  >
                    <Icon className="text-(--color-gold)" size={26} />
                    <p className="mt-5 font-display text-xl font-medium">
                      {g.title}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-(--color-canvas)/20 px-3 py-1 text-xs text-(--color-canvas)/75"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-between text-xs text-(--color-canvas)/50">
                      <span>PROFICIENCY</span>
                      <span>{g.level}%</span>
                    </div>
                    <div className="mt-2 h-1 w-full rounded-full bg-(--color-canvas)/15">
                      <motion.div
                        className="h-1 rounded-full bg-(--color-gold)"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${g.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: easeOutExpo }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </RevealGroup>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal>
                <p className={eyebrow}>MY PROJECTS</p>
                <h2 className={h2}>Things I've designed, built and shipped.</h2>
              </Reveal>
              <a
                href={social[0].href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-(--color-accent) hover:underline"
              >
                More on GitHub <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {cats.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  className={`rounded-full border px-4 py-1.5 text-xs transition-colors ${
                    filter === c
                      ? "border-(--color-ink) bg-(--color-ink) text-(--color-canvas)"
                      : "border-(--color-line) text-(--color-ink-soft) hover:border-(--color-accent) hover:text-(--color-accent)"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((p) => (
                <article key={p.title} className="group">
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={p.image}
                      alt={`${p.title} project preview`}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-5 text-xs tracking-wide text-(--color-accent)">
                    {p.category.toUpperCase()} · {p.year}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium transition-colors group-hover:text-(--color-accent)">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-(--color-ink-soft)">
                    {p.blurb}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-(--color-line) px-3 py-1 text-xs"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-5 text-sm font-medium text-(--color-accent)">
                    {p.live && p.live !== "#" && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        Live demo <ArrowUpRight size={14} />
                      </a>
                    )}
                    {p.code && p.code !== "#" && (
                      <a
                        href={p.code}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        Source code <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section
          id="education"
          className="bg-(--color-canvas-alt) px-6 py-24 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className={eyebrow}>EDUCATION</p>
              <h2 className={h2}>Where I've been learning.</h2>
            </Reveal>
            <RevealGroup
              className="mt-12 divide-y divide-(--color-line) border-y border-(--color-line)"
              stagger={0.06}
            >
              {education.map((e) => (
                <motion.div
                  variants={revealItem}
                  key={e.title}
                  className="grid gap-3 py-8 lg:grid-cols-[0.5fr_1.5fr] lg:gap-10"
                >
                  <div className="flex items-center gap-3">
                    <GraduationCap
                      size={20}
                      className="text-(--color-accent)"
                    />
                    <span className="text-sm font-medium text-(--color-accent)">
                      {e.period}
                    </span>
                  </div>
                  <div>
                    <p className="font-display text-xl font-medium">
                      {e.title}
                    </p>
                    <p className="mt-1 text-sm text-(--color-ink)">{e.place}</p>
                    <p className="mt-2 text-sm leading-relaxed text-(--color-ink-soft)">
                      {e.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className={eyebrow}>CERTIFICATIONS</p>
              <h2 className={h2}>Credentials I've earned.</h2>
            </Reveal>
            <RevealGroup
              className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
              stagger={0.08}
            >
              {certifications.map((c) => (
                <motion.div
                  variants={revealItem}
                  key={c.title}
                  className="flex flex-col rounded-3xl border border-(--color-line) bg-(--color-canvas) p-8"
                >
                  <Award className="text-(--color-gold)" size={28} />
                  <p className="mt-5 text-xs tracking-[0.2em] text-(--color-accent)">
                    {c.issuer.toUpperCase()}
                  </p>
                  <h3 className="mt-3 flex-1 font-display text-xl font-medium">
                    {c.title}
                  </h3>
                  <p className="mt-5 text-sm text-(--color-ink-soft)">
                    Issued {c.date}
                  </p>
                  {c.id && (
                    <p className="mt-1 text-xs text-(--color-ink-soft)/70">
                      Credential ID: {c.id}
                    </p>
                  )}
                  {c.link && (
                    <a
                      href={c.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-(--color-accent) hover:underline"
                    >
                      View Certificate <ArrowUpRight size={15} />
                    </a>
                  )}
                </motion.div>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* Internships */}
        <section
          id="internships"
          className="bg-(--color-canvas-alt) px-6 py-24 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className={eyebrow}>INTERNSHIP EXPERIENCE</p>
              <h2 className={h2}>Learning on real teams.</h2>
            </Reveal>
            <RevealGroup
              className="mt-12 grid gap-8 lg:grid-cols-2"
              stagger={0.1}
            >
              {internships.map((n) => (
                <motion.div
                  variants={revealItem}
                  key={n.role + n.company}
                  className="rounded-3xl border border-(--color-line) bg-(--color-canvas) p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <Briefcase className="text-(--color-accent)" size={24} />
                    <span className="rounded-full border border-(--color-line) px-3 py-1 text-xs">
                      {n.period}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium">
                    {n.role}
                  </h3>
                  <p className="mt-1 text-sm text-(--color-accent)">
                    {n.company} · {n.location}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {n.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-3 text-sm leading-relaxed text-(--color-ink-soft)"
                      >
                        <Check
                          size={16}
                          className="mt-0.5 shrink-0 text-(--color-accent)"
                        />{" "}
                        {pt}
                      </li>
                    ))}
                  </ul>
                  {n.link && (
                    <a
                      href={n.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-(--color-accent) hover:underline"
                    >
                      View Certificate <ArrowUpRight size={15} />
                    </a>
                  )}
                </motion.div>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* Achievements */}
        <section
          id="achievements"
          className="bg-(--color-ink) px-6 py-24 text-(--color-canvas) lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="text-xs tracking-[0.2em] text-(--color-gold)">
                ACHIEVEMENTS
              </p>
              <h2 className={h2}>Moments I'm proud of.</h2>
            </Reveal>
            <RevealGroup
              className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              stagger={0.08}
            >
              {achievements.map((a) => (
                <motion.div
                  variants={revealItem}
                  key={a.title}
                  className="border-t border-(--color-canvas)/15 pt-6"
                >
                  <div className="flex items-center justify-between">
                    <Trophy size={20} className="text-(--color-gold)" />
                    <span className="text-xs text-(--color-canvas)/40">
                      {a.year}
                    </span>
                  </div>
                  <p className="mt-4 font-display text-lg font-medium">
                    {a.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-(--color-canvas)/60">
                    {a.detail}
                  </p>
                  {a.link && (
                    <a
                      href={a.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-(--color-gold) hover:underline"
                    >
                      View  <ArrowUpRight size={15} />
                    </a>
                  )}
                </motion.div>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* Resume */}
        <section id="resume" className="px-6 py-24 lg:px-10">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <Reveal>
              <p className={eyebrow}>RESUME</p>
              <h2 className={h2}>One page. Everything that matters.</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-(--color-ink-soft)">
                A concise overview of my education, technical skills and development experience.
              </p>
              {profile.resume && (
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href={profile.resume} download className={btnDark}>
                    <Download size={16} /> Download resume
                  </a>
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noreferrer"
                    className={btnLine}
                  >
                    <FileText size={16} /> View 
                  </a>
                </div>
              )}
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-(--color-line) bg-(--color-canvas-alt) p-8 sm:p-10">
                <p className="font-display text-2xl font-medium">
                  {profile.name}
                </p>
                <p className="mt-1 text-sm text-(--color-accent)">
                  B.Tech CSE · Full-Stack Developer
                </p>
                <ul className="mt-6 space-y-4">
                  {resumeHighlights.map((r) => (
                    <li
                      key={r}
                      className="flex items-start gap-3 text-sm text-(--color-ink-soft)"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-(--color-accent)"
                      />{" "}
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="relative overflow-hidden bg-(--color-canvas-alt) px-6 py-24 lg:px-10"
        >
          <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <p className={eyebrow}>CONTACT</p>
              <h2 className="mt-5 font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
                Let's build something together.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-(--color-ink-soft)">
                Have an opportunity, a question or a project idea? Send me an
                email or use the contact form.
              </p>
              <div className="mt-10 space-y-5 text-sm">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-(--color-accent)" />
                  {profile.email ? (
                    <a
                      href={`mailto:${profile.email}`}
                      className="hover:text-(--color-accent)"
                    >
                      {profile.email}
                    </a>
                  ) : (
                    <span>princenamdev.511@gmail.com</span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-(--color-accent)" />
                  {profile.phone ? (
                    <>
                      <a
                        href={`https://wa.me/${profile.whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-(--color-accent)"
                        aria-label={`Chat with ${profile.name} on WhatsApp`}
                      >
                        {profile.phone}
                      </a>
                      <a
                        href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                        className="text-xs text-(--color-ink-soft) hover:text-(--color-accent)"
                      >
                        Call
                      </a>
                    </>
                  ) : (
                    <span> 780 600 4885 </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-(--color-accent)" />
                  <span>{contact.location}</span>
                </div>
              </div>
              <div className="mt-10 flex gap-5">
                {social
                  .filter((s) => s.href)
                  .map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-(--color-ink-soft) hover:text-(--color-accent)"
                    >
                      {s.label}
                    </a>
                  ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}