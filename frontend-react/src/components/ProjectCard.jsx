function ProjectCard({ project }) {
  const { title, description, category, image, tech = [], liveUrl, repo } = project;

  return (
    <div className="project-card">
      <div className="project-photo">
        <span className="project-category-tag mono">{category}</span>
        {/* show the image if there is one, otherwise a placeholder */}
        {image ? (
          <img src={image} alt={`${title} preview screenshot`} loading="lazy" />
        ) : (
          <div className="project-photo-empty mono">No photo yet</div>
        )}
      </div>
      <div className="project-body">
        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{description}</p>
        <div className="project-tech">
          {tech.map((t) => (
            <span className="tech-pill" key={t}>{t}</span>
          ))}
        </div>
        <div className="project-links">
          {liveUrl && (
            <a href={liveUrl} className="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer">Live Preview</a>
          )}
          {repo?.url && (
            <a href={repo.url} className="btn btn-ghost btn-sm repo-link" target="_blank" rel="noopener noreferrer">
              {repo.label || "GitHub Repository"}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;