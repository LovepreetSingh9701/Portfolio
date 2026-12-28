import { useEffect, useRef } from "react";

function HeroCanvas() {
  const canvasRef = useRef(null); // gives us the real <canvas> element

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, nodes, frame;

    function setup() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = rect.width;
      h = canvas.height = rect.height;
      const count = Math.min(46, Math.floor((w * h) / 26000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      nodes.forEach((n, i) => {
        if (!reduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
        nodes.slice(i + 1).forEach((m) => {
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(75,245,160,${0.14 * (1 - dist / 130)})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        });
        ctx.fillStyle = "rgba(75,245,160,0.55)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function loop() {
      draw();
      frame = requestAnimationFrame(loop);
    }

    function handleResize() {
      setup();
      draw();
    }

    setup();
    if (reduced) draw();
    else loop();
    window.addEventListener("resize", handleResize);

    // Stop everything when the hero leaves the screen (e.g. going to /projects)
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas id="hero-canvas" ref={canvasRef}></canvas>;
}

export default HeroCanvas;