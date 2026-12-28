import SectionHead from "./SectionHead";
import TimelineItem from "./TimelineItem.jsx";

// Copy first: sort() changes the array it is called on
const sortByOrder = (list) => [...list].sort((a, b) => (a.order || 0) - (b.order || 0));

function Background({ education = [], experience = [] }) {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHead
          kicker="02 — BACKGROUND"
          title="Education & Experience"
          desc="Academic record and hands-on professional experience, most recent first."
        />

        <div className="tracks-grid">
          <div>
            <div className="track-heading">education.timeline()</div>
            <div className="timeline">
              {sortByOrder(education).map((e) => (
                <TimelineItem key={e.id || e._id} title={e.degree} duration={e.duration} place={e.institution}>
                  <div className="timeline-score">{e.level} · Score: <b>{e.score}</b></div>
                </TimelineItem>
              ))}
            </div>
          </div>

          <div>
            <div className="track-heading">experience.timeline()</div>
            <div className="timeline">
              {sortByOrder(experience).map((job) => (
                <TimelineItem
                  key={job.id || job._id}
                  title={job.role}
                  duration={job.duration}
                  place={[job.company, job.location].filter(Boolean).join(" · ")}
                >
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginTop: 10 }}>
                    {job.description}
                  </p>
                  <ul className="exp-highlights">
                    {(job.highlights || []).map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </TimelineItem>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Background;