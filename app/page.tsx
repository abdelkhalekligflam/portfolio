import SplitHero from "./components/split-hero";
import ProjectVideo from "./components/project-video";
import { SiteFooter, SiteHeader } from "./components/site-chrome";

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

export default function Home() {
  return (
    <>
      <SiteHeader />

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

      <SiteFooter />
    </>
  );
}
