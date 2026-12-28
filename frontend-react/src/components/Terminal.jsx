// Turns ["React", "Node"] into 'React', 'Node' with string colouring
function StringList({ items }) {
  return items.map((item, index) => (
    <span key={item}>
      {index > 0 && ", "}
      <span className="tk-str">'{item}'</span>
    </span>
  ));
}

function Terminal({ profile, shortExperience }) {
  // Each entry is one line of the code window
  const lines = [
    <><span className="tk-key">const</span> developer <span className="tk-punc">=</span> {"{"}</>,
    <>&nbsp;&nbsp;name<span className="tk-punc">:</span> <span className="tk-str">'{profile.name}'</span>,</>,
    <>&nbsp;&nbsp;role<span className="tk-punc">:</span> <span className="tk-str">'{profile.designation}'</span>,</>,
    <>&nbsp;&nbsp;experience<span className="tk-punc">:</span> <span className="tk-str">'{shortExperience.toLowerCase()}'</span>,</>,
    <>&nbsp;&nbsp;stack<span className="tk-punc">:</span> [<StringList items={profile.stack} />],</>,
    <>&nbsp;&nbsp;interests<span className="tk-punc">:</span> [<StringList items={profile.interests} />],</>,
    <>&nbsp;&nbsp;<span className="tk-fn">isHiringReady</span><span className="tk-punc">:</span> <span className="tk-key">{String(profile.hiringReady)}</span></>,
    <>{"};"}</>,
  ];

  return (
    <div className="terminal">
      <div className="terminal-head">
        <span className="dot dot--red"></span>
        <span className="dot dot--yellow"></span>
        <span className="dot dot--green"></span>
        <span className="terminal-title">developer.js</span>
      </div>
      <div className="terminal-body">
        {lines.map((line, index) => (
          <div key={index}>
            <span className="line-num">{index + 1}</span>
            {line}
          </div>
        ))}
        <div>&nbsp;</div>
        <div><span className="line-num">9</span><span className="tk-com">// let's build something</span></div>
        <div><span className="line-num">10</span><span className="tk-fn">developer</span>.<span className="tk-fn">connect</span>();</div>
      </div>
    </div>
  );
}

export default Terminal;