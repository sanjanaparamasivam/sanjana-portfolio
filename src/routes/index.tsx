import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowUpRight, Github, Linkedin, Mail, Phone, Menu, X, Plane, Music, Camera,
  Film, Pencil, Cpu, Trophy, Award, GraduationCap, Briefcase, Sparkles, Code2,
  Server, Database, Brain, Send,
} from "lucide-react";
import fraudImage from "@/assets/fraud-detection.png";
import hotelImage from "@/assets/hotel-booking.png";
import danceImage from "@/assets/dance-instructor.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sanjana Paramasivam — Full-Stack & ML Developer" },
      { name: "description", content: "CS undergraduate at SKCET building full-stack apps and machine learning solutions. Projects, experience, achievements and contact." },
      { property: "og:title", content: "Sanjana Paramasivam — Full-Stack & ML Developer" },
      { property: "og:description", content: "Creative CS undergraduate building full-stack and machine learning projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const LINKS = {
  github: "https://github.com/sanjanaparamasivam",
  linkedin: "https://www.linkedin.com/in/sanjana-paramasivam-686ba8325/",
  email: "sanjanaparamasivam26@gmail.com",
  phone: "+91 9791040698",
};

const NAV = [
  ["About", "about"], ["Skills", "skills"], ["Experience", "experience"],
  ["Work", "work"], ["Wins", "achievements"], ["Contact", "contact"],
] as const;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  useReveal();
  return (
    <div className="relative overflow-x-hidden bg-background text-foreground">
      <CursorGlow />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Beyond />
      <Contact />
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © 2026 Sanjana Paramasivam · Built with curiosity
      </footer>
    </div>
  );
}

function SectionHead({ num, kicker, title }: { num: string; kicker: string; title: ReactNode }) {
  return (
    <div className="reveal mb-14">
      <p className="mb-3 font-mono text-sm tracking-widest text-lime">{num} / {kicker}</p>
      <h2 className="font-display text-5xl uppercase leading-[0.95] md:text-7xl [&_em]:font-serif [&_em]:normal-case [&_em]:italic [&_em]:text-lime">{title}</h2>
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5">
        <a href="#top" className="flex items-center gap-2 font-semibold">
          <span className="bg-vivid grid size-9 place-items-center rounded-full font-display text-primary-foreground">SP</span>
          <span className="hidden sm:inline">sanjana</span>
        </a>
        <ul className="hidden gap-7 text-sm md:flex">
          {NAV.map(([l, id]) => (
            <li key={id}><a href={`#${id}`} className="text-muted-foreground transition hover:text-foreground">{l}</a></li>
          ))}
        </ul>
        <a href="#contact" className="hidden rounded-full bg-lime px-5 py-2 text-sm font-semibold text-lime-foreground transition hover:scale-105 md:inline-block">Let’s connect</a>
        <button className="md:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <ul className="glass mx-auto mt-2 max-w-6xl space-y-1 rounded-3xl p-4 md:hidden">
          {NAV.map(([l, id]) => (
            <li key={id}><a onClick={() => setOpen(false)} href={`#${id}`} className="block rounded-xl px-3 py-2 hover:bg-muted">{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}


function Hero() {
  const ring = "FULL-STACK ✦ ML ✦ CREATIVE ✦ CODER ✦ ";

  return (
    <section id="top" className="relative min-h-0 overflow-hidden pt-24 pb-6 xl:min-h-screen xl:pb-0">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="noise pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-40 top-10 size-[34rem] rounded-full bg-secondary/30 blur-[130px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 size-[34rem] rounded-full bg-accent/30 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-[1150px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 xl:px-12">
        <div className="relative z-10 min-w-0">
          <p className="animate-rise mb-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 font-mono text-xs tracking-widest text-muted-foreground">
            <span className="size-2 rounded-full bg-lime" /> HELLO, I'M
          </p>

          <h1 className="leading-[0.85]">
            <span className="animate-rise block font-display text-[17vw] uppercase tracking-tight sm:text-[8.5rem] lg:text-[8.8rem] xl:text-[10rem]">
              San<span className="text-vivid">jana</span>
            </span>

            <span
              className="animate-rise -mt-2 block pl-[8%] font-serif text-[10vw] italic text-lime sm:text-7xl lg:text-[5.8rem] xl:text-[7rem]"
              style={{ animationDelay: ".15s" }}
            >
              Paramasivam
            </span>
          </h1>

          <p
            className="animate-rise mt-8 max-w-lg text-base text-muted-foreground sm:text-lg lg:text-xl"
            style={{ animationDelay: ".3s" }}
          >
            Computer Science undergraduate turning ideas into{" "}
            <span className="font-serif text-xl italic text-foreground sm:text-2xl">
              meaningful
            </span>{" "}
            digital experiences — across full-stack and machine learning.
          </p>

          <div
            className="animate-rise mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: ".45s" }}
          >
            <a
              href="#work"
              className="bg-vivid inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold text-primary-foreground shadow-glow transition hover:scale-105 sm:px-7"
            >
              Explore my work <ArrowUpRight className="size-4" />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold transition hover:border-primary sm:px-7"
            >
              Download Resume <ArrowUpRight className="size-4" />
            </a>

            <div className="ml-1 flex gap-2">
              <a
                aria-label="GitHub"
                href={LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="glass grid size-12 place-items-center rounded-full transition hover:bg-primary"
              >
                <Github className="size-5" />
              </a>

              <a
                aria-label="LinkedIn"
                href={LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass grid size-12 place-items-center rounded-full transition hover:bg-secondary"
              >
                <Linkedin className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-[560px] aspect-[4/5] lg:max-w-none lg:w-full">
          <div className="bg-vivid absolute inset-x-[8%] bottom-0 top-[12%] rounded-t-full shadow-glow" />

          <div className="absolute inset-x-[8%] bottom-0 top-[12%] translate-x-4 -translate-y-4 rounded-t-full border-2 border-lime" />

          <svg
            viewBox="0 0 200 200"
            className="animate-spin-slow absolute -right-2 -top-2 z-20 size-28 sm:size-32 lg:-right-4 lg:size-36"
            aria-hidden
          >
            <defs>
              <path
                id="c"
                d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
              />
            </defs>
            <circle cx="100" cy="100" r="62" className="fill-background" />
            <text className="fill-foreground font-mono text-[15px] tracking-[3px]">
              <textPath href="#c">{ring}</textPath>
            </text>
            <text
              x="100"
              y="112"
              textAnchor="middle"
              className="fill-lime font-display text-[34px]"
            >
              SP
            </text>
          </svg>

          <img
            src="/profile.png"
            alt="Sanjana Paramasivam"
            width={413}
            height={531}
            className="animate-rise relative z-10 h-full w-full object-contain object-bottom drop-shadow-2xl"
            style={{ animationDelay: ".2s" }}
          />

          <span className="animate-float glass absolute -left-2 bottom-24 z-20 rounded-2xl px-3 py-3 text-sm sm:-left-4 sm:px-4">
            <span className="text-vivid font-display text-2xl">8.22</span> CGPA
          </span>

          <span
            className="animate-float absolute -right-1 bottom-10 z-20 rotate-6 rounded-full bg-lime px-3 py-2 text-xs font-bold text-lime-foreground sm:-right-2 sm:px-4 sm:text-sm"
            style={{ animationDelay: "1.5s" }}
          >
            SKCET · CSE ’28
          </span>
        </div>
      </div>
    </section>
  );
}

function CursorGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  useEffect(() => {
    const m = (e: PointerEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", m);
    return () => window.removeEventListener("pointermove", m);
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed z-0 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[100px] transition-transform duration-300"
      style={{ left: pos.x, top: pos.y }} />
  );
}

function Marquee() {
  const words = ["Java", "Spring Boot", "React", "Python", "Machine Learning", "REST APIs", "MySQL", "C++", "DSA"];
  const row = [...words, ...words];
  return (
    <div className="bg-vivid -rotate-2 py-4 text-primary-foreground">
      <div className="flex w-max animate-marquee gap-10 font-display text-3xl uppercase">
        {row.map((w, i) => (<span key={i} className="flex items-center gap-10">{w}<Sparkles className="size-6" /></span>))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-32">
      <SectionHead num="01" kicker="About" title={<>Code with a <em>creative</em> <span className="text-vivid">pulse</span></>} />
      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <p className="reveal text-2xl leading-relaxed md:text-3xl">
          I'm a passionate Computer Science undergraduate who enjoys building technology-driven solutions, solving problems, and exploring innovative ideas.
          <span className="text-muted-foreground"> I love combining technical knowledge with creativity to turn ideas into meaningful digital experiences. Always curious, always learning, always building something new.</span>
        </p>
        <div className="reveal glass relative overflow-hidden rounded-3xl p-8">
          <GraduationCap className="mb-6 size-10 text-lime" />
          <p className="font-mono text-sm text-muted-foreground">2024 — 2028</p>
          <h3 className="mt-2 text-2xl font-bold">B.E. Computer Science & Engineering</h3>
          <p className="mt-2 text-muted-foreground">Sri Krishna College of Engineering and Technology (SKCET), Coimbatore</p>
          <p className="mt-8 font-display text-7xl text-vivid">8.22<span className="text-2xl text-muted-foreground">/10 CGPA</span></p>
          <div className="bg-vivid absolute -right-16 -top-16 size-40 rounded-full opacity-30 blur-2xl" />
        </div>
      </div>
    </section>
  );
}

const SKILLS = [
  { icon: Code2, title: "Languages", items: ["Java", "Python", "C++"], tone: "hover:border-primary" },
  { icon: Sparkles, title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React.js"], tone: "hover:border-accent" },
  { icon: Server, title: "Backend", items: ["Spring Boot", "REST APIs"], tone: "hover:border-secondary" },
  { icon: Database, title: "Database", items: ["MySQL"], tone: "hover:border-lime" },
  { icon: Brain, title: "Core CS", items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems"], tone: "hover:border-primary" },
];

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHead num="02" kicker="Toolkit" title={<>What I <em>build</em> with</>} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map(({ icon: Icon, title, items, tone }, i) => (
          <div key={title} className={`reveal glass group rounded-3xl p-7 transition duration-300 hover:-translate-y-2 ${tone} ${i === 4 ? "lg:col-span-2" : ""}`}>
            <div className="mb-6 flex items-center justify-between">
              <Icon className="size-8 text-lime transition group-hover:rotate-12" />
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
            </div>
            <h3 className="mb-4 text-xl font-bold">{title}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => (
                <span key={s} className="rounded-full border border-border px-3 py-1.5 text-sm transition hover:bg-primary hover:text-primary-foreground">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const EXPERIENCE = [
  { company: "Thiranex", role: "Full Stack Development Intern", date: "Apr 2026 – May 2026", points: [
    "Developed and deployed full-stack applications.",
    "Built an E-Commerce Platform, Task Management System, Blog Platform and Personal Portfolio Website.",
    "Implemented authentication, CRUD operations, REST APIs and database integration.",
    "Used Git and GitHub for version control.",
  ] },
  { company: "Pinnacle Labs", role: "Web Development Intern", date: "Jul 2025 – Aug 2025", points: [
    "Contributed to web application development and maintenance.",
    "Worked on backend debugging and testing.",
    "Improved application reliability through feature enhancements.",
  ] },
];

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHead num="03" kicker="Experience" title={<>Where I've <em>shipped</em></>} />
      <div className="space-y-6">
        {EXPERIENCE.map((e) => (
          <article key={e.company} className="reveal group grid gap-6 rounded-3xl border border-border p-8 transition hover:bg-card md:grid-cols-[1fr_2fr]">
            <div>
              <Briefcase className="mb-4 size-7 text-accent" />
              <h3 className="font-display text-4xl uppercase">{e.company}</h3>
              <p className="mt-1 font-semibold text-lime">{e.role}</p>
              <p className="mt-1 font-mono text-sm text-muted-foreground">{e.date}</p>
            </div>
            <ul className="space-y-3">
              {e.points.map((p) => (
                <li key={p} className="flex gap-3 text-muted-foreground"><span className="bg-vivid mt-2 size-2 shrink-0 rounded-full" />{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

const PROJECTS = [
  {
    n: "01",
    title: "Financial Fraud Detection Dashboard",
    tags: ["Python", "Scikit-learn", "Streamlit", "Pandas"],
    desc: "A machine learning system that flags suspicious financial transactions and generates risk scores — with preprocessing, feature engineering, EDA and an interactive monitoring dashboard.",
    image: fraudImage,
  },
  {
    n: "02",
    title: "Hotel Booking & Housekeeping System",
    tags: ["Java", "Spring Boot", "MySQL"],
    desc: "RESTful APIs for hotel booking, room allocation and housekeeping operations, with backend validation, exception handling and database integration.",
    image: hotelImage,
  },
  {
    n: "03",
    title: "Dance Instructor Application",
    tags: ["React.js", "Spring Boot", "MySQL", "Spring Security", "JWT"],
    desc: "A web app to manage dance instructors and classes — registration, login, JWT authentication, secure REST APIs and full CRUD.",
    image: danceImage,
  },
];

function Projects() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHead num="04" kicker="Featured work" title={<>Selected <em>projects</em></>} />
      <div className="grid gap-8 lg:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <article key={p.n} className={`reveal group overflow-hidden rounded-[2rem] border border-border bg-card transition duration-500 hover:-translate-y-2 hover:shadow-glow ${i === 0 ? "lg:col-span-2" : ""}`}>

            {/* Project Image */}
            <div className={`relative h-64 overflow-hidden ${i === 0 ? "md:h-80" : ""}`}>
              <img
                src={p.image}
                alt={p.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
              <span className="absolute left-6 top-4 font-display text-8xl text-white/50">
                {p.n}
              </span>
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold md:text-3xl">{p.title}</h3>
              <p className="mt-3 text-muted-foreground">{p.desc}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (<span key={t} className="rounded-full bg-muted px-3 py-1 text-xs font-medium">{t}</span>))}
                </div>
                <a href={LINKS.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-lime hover:underline">
                  <Github className="size-4" /> GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  const wins = [
    { icon: Trophy, big: "3rd", text: "Prize at Creovate Innovation Event organized by TN Startup" },
    { icon: Award, big: "Finalist", text: "Policy Conclave 2026 conducted by IIT Kanpur" },
    { icon: Cpu, big: "4×", text: "Hackathons: Adobe University 2026, Appian AI, MOSIP Decode, Theeruathon" },
  ];
  const certs = [
    ["Infosys Springboard", "Machine Learning · Artificial Intelligence · DSA"],
    ["Google", "Crash Course on Python"],
    ["IBM", "Data Science Foundations"],
    ["NPTEL", "Python for Data Science · NLP · Ethical Hacking"],
  ];
  return (
    <section id="achievements" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHead num="05" kicker="Achievements" title={<>Wins <em>&amp;</em> <span className="text-outline">badges</span></>} />
      <div className="grid gap-5 md:grid-cols-3">
        {wins.map(({ icon: Icon, big, text }) => (
          <div key={big} className="reveal glass rounded-3xl p-8 transition hover:-translate-y-1 hover:border-lime">
            <Icon className="size-8 text-accent" />
            <p className="mt-6 font-display text-5xl uppercase text-vivid">{big}</p>
            <p className="mt-3 text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
      <div className="reveal mt-10 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
        {certs.map(([org, c]) => (
          <div key={org} className="bg-background p-6 transition hover:bg-card">
            <p className="font-semibold">{org}</p>
            <p className="text-sm text-muted-foreground">{c}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Beyond() {
  const items = [
    { icon: Plane, label: "Travelling", bg: "bg-secondary text-secondary-foreground", rot: "-rotate-3" },
    { icon: Music, label: "Dancing", bg: "bg-accent text-accent-foreground", rot: "rotate-2" },
    { icon: Camera, label: "Photo Editing", bg: "bg-lime text-lime-foreground", rot: "-rotate-2" },
    { icon: Film, label: "Video Editing", bg: "bg-primary text-primary-foreground", rot: "rotate-3" },
    { icon: Pencil, label: "Drawing", bg: "bg-teal-300 text-black", rot: "-rotate-1" },
    { icon: Cpu, label: "New Tech", bg: "bg-vivid text-primary-foreground", rot: "rotate-1" },
  ];
  return (
    <section className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHead num="06" kicker="Off the clock" title={<>Beyond the <em>code</em></>} />
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
          {items.map(({ icon: Icon, label, bg, rot }) => (
            <div key={label} className={`reveal ${rot} ${bg} flex aspect-[4/3] flex-col justify-between rounded-3xl p-6 transition duration-300 hover:rotate-0 hover:scale-105`}>
              <Icon className="size-10" />
              <p className="font-display text-3xl uppercase md:text-4xl">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function Contact() {
  const field =
    "w-full min-w-0 rounded-2xl border border-input bg-background/60 px-4 py-3 outline-none transition focus:border-primary";

  return (
    <section id="contact" className="mx-auto w-full max-w-7xl px-3 py-16 sm:px-6 sm:py-24">
      <div className="bg-vivid relative overflow-hidden rounded-[2rem] p-1 sm:rounded-[2.5rem]">
        <div className="grid min-w-0 gap-8 rounded-[1.8rem] bg-background p-5 sm:gap-10 sm:p-8 md:grid-cols-2 md:p-14">
          <div className="reveal min-w-0">
            <p className="mb-3 font-mono text-sm tracking-widest text-lime">
              07 / Contact
            </p>

            <h2 className="font-display text-4xl uppercase leading-[0.95] sm:text-5xl md:text-6xl">
              Have an idea or opportunity?{" "}
              <span className="text-vivid">
                Let's create something amazing together.
              </span>
            </h2>

            <div className="mt-8 space-y-4 sm:mt-10">
              <a
                href={`mailto:${LINKS.email}`}
                className="flex min-w-0 items-start gap-3 break-all hover:text-lime"
              >
                <Mail className="mt-1 size-5 shrink-0" />
                <span className="min-w-0">{LINKS.email}</span>
              </a>

              <a
                href="tel:+919791040698"
                className="flex min-w-0 items-center gap-3 break-words hover:text-lime"
              >
                <Phone className="size-5 shrink-0" />
                <span>{LINKS.phone}</span>
              </a>

              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-lime"
              >
                <Linkedin className="size-5 shrink-0" />
                LinkedIn
              </a>

              <a
                href={LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-lime"
              >
                <Github className="size-5 shrink-0" />
                GitHub
              </a>
            </div>
          </div>

          <form
            action="https://formsubmit.co/sanjanaparamasivam26@gmail.com"
            method="POST"
            className="reveal min-w-0 space-y-4"
          >
            <input
              type="hidden"
              name="_subject"
              value="New Portfolio Contact Message!"
            />
            <input type="hidden" name="_captcha" value="false" />

            <div className="grid min-w-0 gap-4 sm:grid-cols-2">
              <input
                required
                name="name"
                placeholder="Your name"
                aria-label="Name"
                className={field}
              />

              <input
                required
                type="email"
                name="email"
                placeholder="Your email"
                aria-label="Email"
                className={field}
              />
            </div>

            <input
              required
              name="subject"
              placeholder="Subject"
              aria-label="Subject"
              className={field}
            />

            <textarea
              required
              name="message"
              rows={6}
              placeholder="Tell me about it..."
              aria-label="Message"
              className={field}
            />

            <button
              type="submit"
              className="bg-vivid inline-flex w-full min-w-0 items-center justify-center gap-2 rounded-full px-5 py-4 font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.02]"
            >
              Send message <Send className="size-4 shrink-0" />
            </button>

            <p className="text-center text-xs text-muted-foreground">
              Your message will be sent directly to my email.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

