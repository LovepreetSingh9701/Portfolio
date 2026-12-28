import { Link } from "react-router-dom";

function Footer({ profile, site }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/#hero" className="nav-logo">
              <span className="logo-bracket">&lt;</span>
              <span>{site.logoText || "Lovepreet"}</span>
              <span className="logo-bracket">/&gt;</span>
            </Link>
            <p>{site.footerSummary || "Full Stack Developer building reliable web applications."}</p>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <div className="footer-col-title">Navigate</div>
              <Link to="/#about">About</Link>
              <Link to="/#education">Education</Link>
              <Link to="/#skills">Skills</Link>
              <Link to="/projects">Projects</Link>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">Connect</div>
              <Link to="/#connect">Contact</Link>
              <a href={profile.resumeFile} download>Resume</a>
              <a href={`mailto:${profile.email}`}>Email</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{site.footerCopyright || `© 2026 ${profile.name}. All rights reserved.`}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;