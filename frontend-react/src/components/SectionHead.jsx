function SectionHead({ kicker, title, desc }) {
  return (
    <div className="section-head">
      <div>
        <div className="section-kicker">{kicker}</div>
        <h2 className="section-title">{title}</h2>
      </div>
      <p className="section-desc">{desc}</p>
    </div>
  );
}

export default SectionHead;