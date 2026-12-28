import { useEffect, useRef, useState } from "react";

// Counts every number inside a text such as "1Y 1M" or "20+"
function CountUp({ value }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0); // 0 to 1

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 1400, 1);
        setProgress(1 - Math.pow(1 - t, 3));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const text = String(value).replace(/\d+/g, (n) => Math.round(n * progress));
  return <span ref={ref}>{text}</span>;
}

export default CountUp;