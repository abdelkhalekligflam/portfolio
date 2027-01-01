import SplitHero from "./components/split-hero";
import ProjectVideo from "./components/project-video";

const projects = [
  {
    name: "Rasid",
    category: "Personal finance app",
    video: "/rasid-demo.mp4",
    poster: "/rasid-dashboard.png.jpg",
    href: "https://github.com/abdelkhalekligflam/Rasid",
  },
  {
    name: "Taskora",
    category: "Productivity app",
    video: "/taskora-demo-optimized.mp4",
    poster: undefined,
    href: "https://github.com/abdelkhalekligflam/Taskora",
  },
  {
    name: "Atelier",
    category: "Inventory & repairs SaaS",
    video: "/atelier-demo.mp4",
    poster: undefined,
    href: "https://github.com/abdelkhalekligflam/Atelier",
  },
];

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 1.28.41.36.78 1.06 0 2.14v3.17c0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="monogram" href="#top" aria-label="Abdelkhalek Ligflam, back to top">
          AL
        </a>
        <nav className="site-nav" aria-label="Main">
          <a href="#top">about</a>
          <a href="#work">work</a>
          <a href="#contact">contact</a>
        </nav>
        <div className="header-socials">
          <a href="https://github.com/abdelkhalekligflam" target="_blank" rel="noreferrer" aria-label="GitHub">
            <GithubIcon />
          </a>
          <a href="https://www.linkedin.com/in/abdelkhalekligflam" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
        </div>
      </header>

      <main>
        <SplitHero />

        <section className="work" id="work" aria-label="Latest work">
          <h2 className="work-heading">Latest work</h2>
          <div className="work-grid">
            {projects.map((project) => (
              <article className="work-card" key={project.name}>
                <div className="work-thumb">
                  <ProjectVideo src={project.video} poster={project.poster} label={`${project.name} demo video`} />
                </div>
                <h3>
                  <a href={project.href} target="_blank" rel="noreferrer">
                    {project.name}
                  </a>
                </h3>
                <p>{project.category}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <nav className="site-nav" aria-label="Footer">
          <a href="#top">about</a>
          <a href="#work">work</a>
          <a href="#contact">contact</a>
        </nav>
        <div className="footer-links">
          <a href="mailto:akhaelk@gmail.com">akhaelk@gmail.com</a>
          <a href="https://github.com/abdelkhalekligflam" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/abdelkhalekligflam" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Abdelkhalek Ligflam</p>
        <a className="back-to-top" href="#top" aria-label="Back to top">↑</a>
      </footer>
    </>
  );
}
