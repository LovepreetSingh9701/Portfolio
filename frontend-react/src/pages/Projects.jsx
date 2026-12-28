import { useState } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";

function Projects({ projects = [] }) {
  const [filter, setFilter] = useState("All");

  // Both are calculated from props and state, so they need no state of their own
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const visible = [...projects]
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .filter((p) => filter === "All" || p.category === filter);

  return (
    <>
      <header className="page-header">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / Projects</div>
          <div className="section-kicker">ALL WORK</div>
          <h1 className="section-title">Things I've Built</h1>
          <div className="filter-bar">
            {categories.map((c) => (
              <button key={c} className={c === filter ? "filter-chip active" : "filter-chip"} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="projects-grid">
            {visible.map((p) => <ProjectCard key={p.id || p._id} project={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}

export default Projects;