import SectionHead from "./SectionHead";

function Skills({ categories = [] }) {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHead
          kicker="03 — TOOLKIT"
          title="Skills & Tools"
          desc="Languages, frameworks, and tools I use to ship full stack products."
        />
        <div className="skills-grid">
          {categories.map((cat) => (
            <div className="skill-category" key={cat.id || cat._id}>
              <div className="skill-category-title">{cat.title}</div>
              <div className="skill-chip-list">
                {(cat.items || []).map((skill) => (
                  <span className="skill-chip" key={skill.id || skill._id}>{skill.name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;