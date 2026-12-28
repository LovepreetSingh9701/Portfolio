import Terminal from "./Terminal";
import HeroCanvas from "./HeroCanvas";
import TypedRoles from "./TypedRoles";
import CountUp from "./CountUp";

// "1 Year 1 Month" -> "1Y 1M"
function abbreviate(label = "") {
  return label.replace(/\s*Years?/i, "Y").replace(/\s*Months?/i, "M");
}

function Hero({ profile, site }) {
  const shortExperience = abbreviate(profile.experienceLabel);

  // The admin can write {experience} inside the text
  const summary = (
    site.heroShortSummary ||
    "I build full stack web applications, with {experience} of experience shipping real products."
  ).replace(/\{experience\}/gi, profile.experienceLabel || "");

  const stats = [
    { label: site.stats?.experienceLabel || "Experience", value: shortExperience },
    { label: site.stats?.projectsLabel || "Projects Built", value: site.stats?.projectsValue || "7+" },
    { label: site.stats?.toolsLabel || "Tools & Tech", value: site.stats?.toolsValue || "20+" },
  ];

  return (
    <section className="hero" id="hero">
      <HeroCanvas />
      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="status-dot"></span>
            <span>{site.heroStatus || "Available for opportunities"}</span>
          </div>
          <h1 className="hero-title">Hi, I'm <span>{profile.name}</span></h1>
          <div className="hero-role-line mono">
            <span>&gt;</span>
            <TypedRoles roles={profile.taglineRoles?.length ? profile.taglineRoles : [profile.designation]} />
          </div>
          <p className="hero-summary">{summary}</p>
          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">View Projects</a>
            <a href={profile.resumeFile} className="btn btn-ghost" download>Download Resume</a>
            <a href="#connect" className="btn btn-ghost">Contact Me</a>
          </div>
          <div className="hero-stats">
            {stats.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <div className="stat-value"><CountUp value={stat.value} /></div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <Terminal profile={profile} shortExperience={shortExperience} />
      </div>
    </section>
  );
}

export default Hero;