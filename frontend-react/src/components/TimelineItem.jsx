// "children" is whatever you write between <TimelineItem> and </TimelineItem>
function TimelineItem({ title, duration, place, children }) {
  return (
    <div className="timeline-item">
      <div className="timeline-card">
        <div className="timeline-top">
          <span className="timeline-degree">{title}</span>
          <span className="timeline-duration mono">{duration}</span>
        </div>
        <div className="timeline-inst">{place}</div>
        {children}
      </div>
    </div>
  );
}

export default TimelineItem;