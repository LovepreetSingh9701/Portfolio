import Badge from "./Badge";

const BADGES = [
  "Full Stack Development",
  "Clean Architecture",
  "API Design",
  "Robotics & IoT",
  "Problem Solving",
];

function About({ profile }) {
  // "2000-09-08" -> "08 / 09 / 2000"
  const dob = (profile.dob || "").slice(0, 10).split("-").reverse().join(" / ");

  const rows = [
    ["NAME", profile.name],
    ["DESIGNATION", profile.designation],
    ["DOB", dob],
    ["EMAIL", profile.email],
    ["ADDRESS", profile.address],
    ["EXPERIENCE", profile.experienceLabel],
  ];

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-kicker">01 — ABOUT</div>
            <h2 className="section-title">Summary</h2>
          </div>
          <p className="section-desc">A quick profile card and a short summary of who I am and how I work.</p>
        </div>

        <div className="about-grid">
          <div className="about-card mono">
            {rows.map(([key, value]) => (
              <div className="id-card-row" key={key}>
                <span className="k">{key}</span>
                <span className="v">{value}</span>
              </div>
            ))}
          </div>

          <div className="about-text">
            <p>{(profile.summary || "").replace(/\{experience\}/gi, profile.experienceLabel || "")}</p>
            <div className="about-badges">
              {BADGES.map((badge) => (
                <Badge key={badge} text={badge} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;