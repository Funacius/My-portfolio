"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const navItems = ["About", "Projects", "Skills", "Experience", "Architecture", "Contact"];

const profile = {
  name: "Bui Quoc Thai",
  title: "Data Analytics Intern / Full-stack Developer",
  location: "Ho Chi Minh City, Viet Nam",
  email: "quocthai1492005@gmail.com",
  phone: "0812887005",
  linkedin: "https://www.linkedin.com",
  github: "https://www.github.com",
  availability: "Available from June 2026",
  university: "Ho Chi Minh City University of Technology (HCMUT)",
};

const projects = [
  {
    name: "Smart Irrigation System",
    summary:
      "YoloFarm agriculture platform combining IoT, sensor monitoring, MQTT bridge services, and a React dashboard for smarter cultivation workflows.",
    impact:
      "Worked as a full-stack developer across API integration, dashboard screens, data visualization, irrigation controls, and service coordination.",
    stack: ["React", "Express", "MongoDB", "MQTT", "IoT"],
    gradient: "from-emerald-400 via-cyan-300 to-blue-500",
    metric: "Full-stack",
  },
  {
    name: "Task Management Database System",
    summary:
      "Database-centered task management platform with Trello-inspired workflows, normalized relational design, custom fields, labels, checklists, and activity feeds.",
    impact:
      "Researched suitable tech stacks, implemented the frontend experience, and mapped UI interactions to a structured schema for practical project management use cases.",
    stack: ["React", "Relational DB", "Schema Design", "Frontend"],
    gradient: "from-rose-400 via-amber-300 to-violet-500",
    metric: "Frontend",
  },
  {
    name: "IRMS",
    summary:
      "Enterprise information and HR management system built around structured workflows, normalized data, payroll, attendance, and performance modules.",
    impact:
      "Implemented robust RESTful APIs with Node.js, Express, and MongoDB to centralize data and reduce manual administrative errors.",
    stack: ["Node.js", "Express", "MongoDB", "REST APIs"],
    gradient: "from-sky-400 via-indigo-300 to-fuchsia-500",
    metric: "Backend",
  },
];

const additionalProjects = [
  {
    name: "Aim Trainer",
    description:
      "Minimalist Python/Pygame reflex game with a robust state machine, dynamic difficulty, scoring, pause flow, and result analytics.",
    tags: ["Python", "Pygame", "State Machine"],
  },
  {
    name: "Cutting Stock Optimization",
    description:
      "Mathematical modelling assignment for an NP-hard cutting stock problem, with policy-based solution design and greedy algorithm demonstration.",
    tags: ["Optimization", "Python", "Algorithms"],
  },
];

const skillGroups = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "Java", "C++", "C#"],
  },
  {
    category: "Frontend",
    items: ["React", "Vite", "HTML5", "CSS3", "UI Components"],
  },
  {
    category: "Backend & APIs",
    items: ["Node.js", "Express", "RESTful APIs", "API Contracts"],
  },
  {
    category: "Data & Database",
    items: ["MongoDB", "Relational Design", "Normalization", "Data Modeling"],
  },
  {
    category: "Tools",
    items: ["Git", "Docker", "VS Code", "Technical Documentation"],
  },
  {
    category: "Game & Interactive",
    items: ["Unity", "Unreal Engine", "Pygame", "Socket Programming"],
  },
];

const profileLinks = [
  { label: "Email", href: `mailto:${profile.email}`, value: profile.email },
  { label: "Phone", href: `tel:${profile.phone}`, value: profile.phone },
  { label: "LinkedIn", href: profile.linkedin, value: "linkedin.com" },
  { label: "GitHub", href: profile.github, value: "github.com" },
];

const aboutHighlights = [
  {
    title: "Backend & API mindset",
    detail:
      "Comfortable designing RESTful APIs, separating responsibilities, and keeping business rules clear.",
    signal: "Node.js / Express",
  },
  {
    title: "Database thinking",
    detail:
      "Understands relational design, normalization, MongoDB usage, and how data shape affects product workflows.",
    signal: "1NF to BCNF",
  },
  {
    title: "Full-stack delivery",
    detail:
      "Can connect React interfaces with backend contracts, IoT data flows, and practical user-facing dashboards.",
    signal: "React + APIs",
  },
  {
    title: "Engineering documentation",
    detail:
      "Writes setup notes, project structure, technical decisions, and implementation details that help teams move faster.",
    signal: "Clear handoff",
  },
];

const heroSignals = [
  { label: "University", value: "HCMUT" },
  { label: "Availability", value: "Jun 2026" },
  { label: "English", value: "IELTS 7.0" },
];

const experience = [
  {
    role: "YoloFarm - Full-stack Developer",
    detail:
      "Built full-stack features for a farm data platform, connecting API contracts, IoT data flows, documentation standards, and real-time React dashboard screens for sensor data and anomaly detection.",
  },
  {
    role: "Enterprise HR Management System - Backend Developer",
    detail:
      "Designed RESTful APIs with Node.js, Express, and MongoDB for payroll calculation, attendance tracking, performance evaluation, and centralized operational data.",
  },
  {
    role: "Task Management System - Frontend Developer",
    detail:
      "Built a Trello-inspired Kanban interface in React with dynamic checklist, label, activity feed, and custom-field interactions backed by a normalized relational schema.",
  },
];

const architecturePrinciples = [
  "Start from system boundaries: who owns the data, who changes state, and which contracts must stay stable.",
  "Model the domain before the screens so entities, relationships, and workflow rules are explicit.",
  "Choose architecture by constraints: team size, integration points, deployment effort, and expected change.",
  "Design for maintainability with clear modules, traceable decisions, and interfaces that are easy to test.",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <motion.div
      className="mx-auto mb-12 max-w-3xl text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={fadeUp}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <p className="mb-3 font-mono text-sm uppercase tracking-[0.26em] text-cyan-300">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-zinc-400">{body}</p>
    </motion.div>
  );
}

function CopyContactButton({
  icon,
  value,
  tone = "light",
}: {
  icon: "email" | "phone";
  value: string;
  tone?: "light" | "dark";
}) {
  const [copySequence, setCopySequence] = useState(0);

  async function copyValue() {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(value);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopySequence((current) => current + 1);
  }

  const iconPath =
    icon === "email"
      ? "M4 6.5h16v11H4z M4.8 7.2l7.2 5.3 7.2-5.3"
      : "M7.5 4.5l2.1-.7 2.1 4-1.4 1.1c.9 1.8 2.2 3.1 4 4l1.1-1.4 4 2.1-.7 2.1c-.4 1.1-1.5 1.8-2.7 1.6-5.1-.8-9.2-4.9-10-10-.2-1.2.5-2.3 1.5-2.8z";

  return (
    <button
      type="button"
      onClick={copyValue}
      className={
        tone === "light"
          ? "group inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
          : "group inline-flex items-center justify-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
      }
      aria-label={`Copy ${icon}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      >
        <path d={iconPath} />
      </svg>
      <span className="relative h-5 min-w-0 overflow-hidden">
        <motion.span
          key={`value-${copySequence}`}
          className="block whitespace-nowrap"
          animate={
            copySequence === 0
              ? { y: "0%" }
              : { y: ["0%", "-120%", "120%", "0%"] }
          }
          transition={
            copySequence === 0
              ? { duration: 0 }
              : { duration: 1.05, ease: "easeInOut", times: [0, 0.24, 0.56, 1] }
          }
        >
          {value}
        </motion.span>
        <motion.span
          key={`copied-${copySequence}`}
          className="absolute inset-0 block whitespace-nowrap"
          initial={false}
          animate={
            copySequence === 0
              ? { y: "120%" }
              : { y: ["120%", "0%", "0%", "-120%"] }
          }
          transition={
            copySequence === 0
              ? { duration: 0 }
              : { duration: 1.05, ease: "easeInOut", times: [0, 0.24, 0.56, 1] }
          }
        >
          Copied
        </motion.span>
      </span>
    </button>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#05070c] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.16),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(168,85,247,0.14),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.05),transparent_18%)]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#05070c]/75 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="font-mono text-sm font-semibold text-white">
            Thai<span className="text-cyan-300">.</span>Portfolio
          </a>
          <div className="hidden items-center gap-6 text-sm text-zinc-400 lg:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="transition-colors hover:text-white"
              >
                {item}
              </a>
            ))}
          </div>
          <details className="group relative">
            <summary className="list-none rounded-full border border-cyan-300/30 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/10 [&::-webkit-details-marker]:hidden">
              Profiles
            </summary>
            <div className="absolute right-0 mt-3 w-72 rounded-3xl border border-white/10 bg-[#08111d]/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl">
              {profileLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block rounded-2xl px-4 py-3 transition hover:bg-white/10"
                >
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                    {link.label}
                  </span>
                  <span className="mt-1 block truncate text-sm text-zinc-200">{link.value}</span>
                </a>
              ))}
            </div>
          </details>
        </nav>
      </header>

      <section id="top" className="relative mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-24 pt-32 sm:px-8">
        <div className="grid w-full gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7 }}>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs uppercase tracking-[0.22em] text-cyan-200">
              {profile.availability}
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] text-white sm:text-7xl">
              {profile.name} builds data-aware software with clean systems.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400">
              {profile.title} based in {profile.location}. I am a HCMUT student focused on
              scalable backend architecture, RESTful APIs, data modeling, and practical full-stack
              products that turn messy workflows into reliable systems.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="rounded-full bg-cyan-300 px-6 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                View Featured Work
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
              >
                Start a Conversation
              </a>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          >
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-cyan-950/30">
              <div className="rounded-[1.5rem] border border-white/10 bg-[#080c14] p-5">
                <div className="mb-5 flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-300" />
                  <span className="h-3 w-3 rounded-full bg-emerald-300" />
                </div>
                <div className="font-mono text-sm leading-7 text-zinc-300">
                  <p><span className="text-fuchsia-300">const</span> thai = {"{"}</p>
                  <p className="pl-5">
                    role: <span className="text-cyan-200">&quot;intern-ready software engineer&quot;</span>,
                  </p>
                  <p className="pl-5">
                    builds: [<span className="text-emerald-200">&quot;REST APIs&quot;</span>,{" "}
                    <span className="text-emerald-200">&quot;React UIs&quot;</span>,{" "}
                    <span className="text-emerald-200">&quot;data workflows&quot;</span>],
                  </p>
                  <p className="pl-5">
                    mindset: <span className="text-amber-200">&quot;model first, ship clearly&quot;</span>,
                  </p>
                  <p className="pl-5">status: <span className="text-violet-200">&quot;available from June 2026&quot;</span>,</p>
                  <p>{"};"}</p>
                </div>
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {heroSignals.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">{item.label}</p>
                      <p className="mt-2 text-sm font-medium text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="relative px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="About"
            title="Computer engineering foundation, product delivery mindset."
            body={`I am a third-year student at ${profile.university}, with hands-on experience in RESTful API design, database normalization, React interfaces, IoT workflows, and engineering documentation.`}
          />
          <motion.div
            className="grid gap-4 sm:grid-cols-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.08 }}
          >
            {aboutHighlights.map((item) => (
              <motion.div key={item.title} variants={fadeUp} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                <div className="mb-5 inline-flex rounded-full border border-cyan-300/20 px-3 py-1 font-mono text-xs text-cyan-200">
                  {item.signal}
                </div>
                <p className="text-xl font-semibold text-white">{item.title}</p>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="projects" className="relative px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Project work with real engineering boundaries."
            body="These projects show full-stack delivery, frontend implementation, database thinking, IoT integration, API design, and practical product workflows."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.article
                key={project.name}
                className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-white/25"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.gradient}`} />
                <div className={`mb-8 h-36 rounded-3xl bg-gradient-to-br ${project.gradient} p-px`}>
                  <div className="flex h-full flex-col justify-between rounded-3xl bg-[#07101b]/88 p-5">
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-white/70">{project.metric}</p>
                    <div className="h-12 rounded-2xl border border-white/15 bg-white/10 shadow-inner shadow-white/10" />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-white">{project.name}</h3>
                <p className="mt-4 min-h-28 text-sm leading-6 text-zinc-400">{project.summary}</p>
                <p className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-zinc-300">
                  {project.impact}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {additionalProjects.map((project, index) => (
              <motion.article
                key={project.name}
                className="rounded-3xl border border-white/10 bg-[#07101b]/70 p-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ delay: index * 0.06 }}
              >
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
                  Additional Build
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">{project.name}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="relative px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Skills"
            title="Languages, frameworks, and engineering tools."
            body="Grouped by the way I use them in projects: implementation languages, frontend delivery, backend contracts, data modeling, team tools, and interactive systems."
          />
          <motion.div
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ staggerChildren: 0.06 }}
          >
            {skillGroups.map((group) => (
              <motion.div
                key={group.category}
                variants={fadeUp}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
              >
                <div className="mb-5 flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-white">{group.category}</h3>
                  <span className="rounded-full border border-cyan-300/20 px-3 py-1 font-mono text-xs text-cyan-200">
                    {group.items.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-sm text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="experience" className="relative px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Experience"
            title="Hands-on project roles."
            body="I have worked across full-stack implementation, backend APIs, frontend UI delivery, database-oriented workflows, tech-stack research, and technical documentation."
          />
          <div className="space-y-4">
            {experience.map((item, index) => (
              <motion.div
                key={item.role}
                className="grid gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:grid-cols-[220px_1fr]"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                variants={fadeUp}
                transition={{ delay: index * 0.08 }}
              >
                <p className="font-semibold text-cyan-200">{item.role}</p>
                <p className="leading-7 text-zinc-400">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="architecture" className="relative px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Architecture Thinking"
            title="How I reason about systems."
            body="I try to think like a software architect before writing code: clarify boundaries, model the domain, evaluate constraints, and make decisions that keep the system understandable."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {architecturePrinciples.map((principle, index) => (
              <motion.div
                key={principle}
                className="rounded-3xl border border-white/10 bg-[#07101b]/80 p-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ delay: index * 0.06 }}
              >
                <span className="font-mono text-sm text-cyan-300">0{index + 1}</span>
                <p className="mt-4 text-xl font-medium leading-8 text-white">{principle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative px-5 py-24 sm:px-8">
        <motion.div
          className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/[0.05] p-8 text-center shadow-2xl shadow-cyan-950/20 sm:p-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <p className="font-mono text-sm uppercase tracking-[0.26em] text-cyan-300">Contact</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-5xl">
            Let&apos;s talk about internship opportunities where I can contribute and grow.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-zinc-400">
            {profile.name} is open to suitable intern roles from June 2026, including software
            engineering, frontend, backend, full-stack, data, QA, game development, and product
            engineering teams that value learning, ownership, and practical delivery.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <CopyContactButton icon="email" value={profile.email} />
            <CopyContactButton icon="phone" value={profile.phone} tone="dark" />
            {profileLinks
              .filter((link) => link.href.startsWith("http"))
              .map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
