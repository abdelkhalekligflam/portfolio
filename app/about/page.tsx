import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/site-chrome";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Abdelkhalek Ligflam, a front-end developer from Ouarzazate building interfaces with React, Next.js and TypeScript.",
};

const tools = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Zustand",
  "shadcn/ui",
  "Chakra UI",
  "HeroUI",
  "Supabase",
  "Git",
  "GitHub",
];

const experience = [
  {
    period: "03/2026 — 06/2026",
    role: "Front-End Developer Intern",
    place: "IMFA Solution",
    text: "Building LFAHEM, a Moroccan AI conversational agent with Darija support, with React and TypeScript.",
  },
  {
    period: "10/2025 — 02/2026",
    role: "Front-End Developer Intern",
    place: "Algorium Academy",
    text: "Building responsive web interfaces and learning production front-end workflows.",
  },
  {
    period: "From 10/2025",
    role: "Web Development Bootcamp",
    place: "JobInTech, Ouarzazate",
    text: "Intensive training in modern web development, from fundamentals to React and Next.js projects.",
  },
];

export default function About() {
  return (
    <>
      <SiteHeader />
      <main className="about" id="top">
        <h1 className="about-title">about</h1>

        <section className="about-intro">
          <div className="about-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/portrait-photo.svg" alt="Abdelkhalek Ligflam" />
          </div>
          <div className="about-copy">
            <p className="about-lead">
              I&apos;m Abdelkhalek, a front-end developer from Ouarzazate who
              likes making complex things feel simple.
            </p>
            <p>
              Before tech, I studied Economics and Management, and that
              background still shapes how I build: analytical thinking, a
              product mindset, and a lot of attention to whether an interface
              actually helps the person using it.
            </p>
            <p>
              Today I build responsive, accessible web experiences with React,
              Next.js and TypeScript, from personal finance apps to SaaS
              tools for real businesses.
            </p>
            <p className="about-availability">
              Open to junior front-end opportunities — remote preferred, open
              to relocating.
            </p>
            <div className="about-actions">
              <a className="button-dark" href="/Abdelkhalek-Ligflam-CV.pdf" download>
                Download CV ↓
              </a>
              <a className="button-light" href="mailto:akhaelk@gmail.com">
                akhaelk@gmail.com
              </a>
            </div>
          </div>
        </section>

        <section className="about-section" aria-label="Tools and technologies">
          <h2 className="about-heading">Tools &amp; technologies</h2>
          <ul className="tool-list">
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </section>

        <section className="about-section" aria-label="Experience">
          <h2 className="about-heading">Experience</h2>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-row" key={`${item.place}-${item.period}`}>
                <p className="timeline-period">{item.period}</p>
                <div>
                  <h3>
                    {item.role} · <span>{item.place}</span>
                  </h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section about-grid" aria-label="Education and languages">
          <div>
            <h2 className="about-heading">Education</h2>
            <p className="about-fact">
              Licence in Economics &amp; Management
              <span>Université Ibn Zohr, Agadir — 2020</span>
            </p>
          </div>
          <div>
            <h2 className="about-heading">Languages</h2>
            <p className="about-fact">
              Tamazight · Arabic · French · English
              <span>Native Tamazight, fluent Arabic, intermediate French, basic English</span>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
