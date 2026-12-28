import { Link } from "react-router-dom";
import SectionHead from "./SectionHead";
import ProjectCard from "./ProjectCard";

function FeaturedProjects({ projects = [] }) {
  const sorted = [...projects].sort((a, b) => (a.order || 0) - (b.order || 0));
  const featured = sorted.filter((p) => p.featured);
  const list = featured.length ? featured : sorted.slice(0, 3);

  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead
          kicker="04 — SELECTED WORK"
          title="Featured Projects"
          desc="A few things I've built recently."
        />
        <div className="projects-grid">
          {list.map((p) => <ProjectCard key={p.id || p._id} project={p} />)}
        </div>
        <div className="projects-cta">
          <Link to="/projects" className="btn btn-ghost">View All Projects →</Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;