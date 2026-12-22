import { useState } from "react";
import "./App.css";
import "./HeroPhoto.css";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";



const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div className="nav-container">

          <a className="logo" href="#home">
            Het<span>.</span>
          </a>

          <nav
            className={`nav-links ${menuOpen ? "active" : ""}`}
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            className="menu-button"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>
      </header>

      <main>
        {/* ================= HERO ================= */}

        <section className="hero" id="home">

          <div className="glow glow-one"></div>
          <div className="glow glow-two"></div>

          {/* LEFT SIDE: INTRODUCTION */}

          <div className="hero-content">

            <div className="availability">
              <span className="status-dot"></span>
              Open to Opportunities
            </div>

            <p className="greeting">Hello, I'm</p>

            <h1>
              Het <span>Jadav.</span>
            </h1>

            <h2>
              AI/ML Enthusiast & Python Developer
            </h2>

            <p className="description">
              Computer Science and Engineering undergraduate
              passionate about Machine Learning, Natural Language
              Processing, and building intelligent applications
              that solve real-world problems.
            </p>

            <div className="hero-buttons">

              <a
                className="primary-button"
                href="https://github.com/Hetjadav"
                target="_blank"
                rel="noopener noreferrer"
              >
                View GitHub ↗
              </a>

              <a
                className="secondary-button"
                href="mailto:jadavhet38@gmail.com"
              >
                Contact Me
              </a>

              <a
                href="/Jadav%20Het%20CV.pdf"
                download="Het_Jadav_Resume.pdf"
                className="secondary-button"
              >
                Download CV ↓
              </a>

            </div>

            <div className="hero-footer">
              <span>📍 Bharuch, Gujarat, India</span>
              <span>Python • Machine Learning • NLP</span>
            </div>

          </div>

          {/* RIGHT SIDE: PROFILE PHOTO */}

          <div className="hero-photo-wrapper">

            <div className="hero-photo-frame">

              <img
                src="/images/profile.png"
                alt="Het Jadav profile"
                className="hero-photo"
              />

            </div>

          </div>

          {/* SCROLL INDICATOR */}

          <div className="scroll-indicator">
            <span>Scroll to explore</span>
            <span className="scroll-arrow">↓</span>
          </div>

        </section>

        {/* ================= ABOUT ================= */}
        <About />

        {/* ================= EDUCATION ================= */}
        <Education />

        {/* ================= SKILLS ================= */}
        <Skills />

        {/* ================= EXPERIENCE ================= */}
        <Experience />

        {/* ================= PROJECTS ================= */}
        <Projects />

        {/* ================= CONTACT ================= */}

        <Contact />

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Het Jadav.
          All rights reserved.
        </p>

        <a
          href="https://github.com/Hetjadav"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>
      </footer>

    </div>
  );
}

export default App;