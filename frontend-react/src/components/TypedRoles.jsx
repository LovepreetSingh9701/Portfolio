import { useState, useEffect } from "react";

function TypedRoles({ roles }) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const current = roles[index % roles.length] || "";

  useEffect(() => {
    let delay = deleting ? 40 : 70;
    if (!deleting && length === current.length) delay = 1400; // pause on a full word

    const timer = setTimeout(() => {
      if (!deleting && length === current.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else setLength((n) => n + (deleting ? -1 : 1));
    }, delay);

    return () => clearTimeout(timer); // cleanup
  }, [length, deleting, current]);

  return <span>{current.slice(0, length)}</span>;
}

export default TypedRoles;