import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const SECTIONS = ["hero", "about", "education", "skills", "work", "connect"];

export function useActiveSection() {
  const { pathname } = useLocation();
  const [active, setActive] = useState("hero");

  useEffect(() => {
    if (pathname !== "/") return;

    function update() {
      let current = SECTIONS[0];
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      setActive(atBottom ? SECTIONS.at(-1) : current);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  return pathname === "/projects" ? "work" : active;
}