import { useState } from "react";
import { Link } from "react-router-dom";
import { useActiveSection } from "../hooks/useActiveSection";

// Data lives outside the component: it never changes
const NAV_ITEMS = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#about" },
  { label: "Education", href: "/#education" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/projects" },
  { label: "Connect", href: "/#connect" },
];

function Navbar({ profile, site }) {
  // Is the mobile menu open? Changing this re-draws the component
  const [isOpen, setIsOpen] = useState(false);
  const active = useActiveSection();

  // "/#about" -> "about", "/projects" -> "work"
  const linkClass = (href) => (href === (active === "work" ? "/projects" : `/#${active}`) ? "active" : "");

  return (
    <>
      <header className="navbar" id="navbar">
        <Link to="/#hero" className="nav-logo">
          <span className="logo-bracket">&lt;</span>
          <span>{site.logoText || "Lovepreet"}</span>
          <span className="logo-bracket">/&gt;</span>
        </Link>

        <nav className="nav-links">
          {NAV_ITEMS.map((item) => (
            <Link key={item.label} to={item.href} className={linkClass(item.href)}>{item.label}</Link>
          ))}
        </nav>

        <div className="nav-actions">
          <a href={profile.resumeFile} className="btn btn-primary btn-sm" download>Resume ↓</a>
          <button className="nav-toggle" aria-label="Open menu" onClick={() => setIsOpen(true)}>
            <span>☰</span>
          </button>
        </div>
      </header>

      <div className={isOpen ? "mobile-drawer open" : "mobile-drawer"}>
        <button className="mobile-drawer-close" aria-label="Close menu" onClick={() => setIsOpen(false)}>
          ✕
        </button>
        {NAV_ITEMS.map((item) => (
          <Link key={item.label} to={item.href} className={linkClass(item.href)} onClick={() => setIsOpen(false)}>
            {item.label}
          </Link>
        ))}
      </div>
    </>
  );
}

export default Navbar;