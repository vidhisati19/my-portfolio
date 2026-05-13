import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  siC,
  siElasticsearch,
  siFastapi,
  siFirebase,
  siGithub,
  siLinux,
  siMeta,
  siNextdotjs,
  siNumpy,
  siOpenjdk,
  siPandas,
  siPython,
  siR,
  siReact,
  siScikitlearn,
  siSqlite,
} from "simple-icons";
import portraitPhoto from "./portrait.jpg";
import "./styles.css";

const profile = {
  name: "Vidhi Sati",
  title: "Computing Science Student | AI/ML, Data Science & Software Development",
  tagline: "",
  location: "Edmonton, AB",
  email: "vsati@ualberta.ca",
  phone: "587-937-0967",
  photo: portraitPhoto,
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/vidhi-sati-705b56165" },
    { label: "GitHub", href: "https://github.com/vidhisati19" },
    { label: "Email", href: "mailto:vsati@ualberta.ca" },
  ],
};

const projects = [
  {
    name: "Quiet Signals",
    type: "Burnout Reflection App | Next.js, TypeScript, Firebase, MediaPipe, Gemini API",
    description:
      "Built a privacy-first workplace reflection app based on the Burnout Assessment Tool, with scenario-driven interactions, consent handling, PDF export, Gemini summaries, and optional local facial/voice signal analysis.",
    accent: "rose",
    href: "https://github.com/znafi/Quiet-signals.git",
  },
  {
    name: "Event Lottery Registration App",
    type: "Android, Java, Firebase, Google Maps API",
    description:
      "Built an Android event registration platform with lottery-based participant selection, waitlists, Firebase notifications, role-based workflows, QR codes, Google Maps integration, and test coverage.",
    accent: "berry",
    href: "https://github.com/CMPUT301W26forked/forked-events.git",
  },
  {
    name: "COOKED",
    type: "AI Learning Assistant | React, Python, FastAPI, Gemini API",
    description:
      "Built an AI tutoring app with Socratic prompts, answer-unlock logic, dynamic Gemini task classification, effort scoring, and fallback behavior for API availability.",
    accent: "blush",
    href: "https://github.com/hridita11/ChickenNuggets_Cooked.git",
  },
];

const skillGroups = [
  {
    name: "AI + Data",
    shortcut: "A",
    summary: "Tools I use for retrieval, modeling, analysis, and data-heavy experimentation.",
    skills: [
      { name: "Python", icon: siPython },
      { name: "SQL", icon: siSqlite },
      { name: "Pandas", icon: siPandas },
      { name: "NumPy", icon: siNumpy },
      { name: "scikit-learn", icon: siScikitlearn },
      { name: "R", icon: siR },
    ],
  },
  {
    name: "Systems + Search",
    shortcut: "S",
    summary: "Search and infrastructure tools from legal retrieval and technical project work.",
    skills: [
      { name: "Elasticsearch", icon: siElasticsearch },
      { name: "FAISS", icon: siMeta },
      { name: "Linux", icon: siLinux },
      { name: "GitHub", icon: siGithub },
      { name: "Firebase", icon: siFirebase },
    ],
  },
  {
    name: "Product Builds",
    shortcut: "P",
    summary: "Frontend, backend, and app-development tools used across hackathons and shipped projects.",
    skills: [
      { name: "React", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "FastAPI", icon: siFastapi },
      { name: "Java", icon: siOpenjdk },
      { name: "C", icon: siC },
    ],
  },
];

const timeline = [
  {
    year: "May-Jun 2026",
    title: "AI/ML Fellow, AI4Good Lab - AMII",
    text: "Selected as 1 of 25 trainees in the Edmonton cohort, developing machine learning skills through hands-on projects and mentorship from Mila, AMII, and Vector Institute researchers.",
  },
  {
    year: "Feb-Apr 2026",
    title: "Information Retrieval Researcher, ICAIL COLIEE 2026",
    text: "Developed a hybrid legal case retrieval pipeline using BM25, Elasticsearch, BERT dense retrieval, FAISS, and weighted Reciprocal Rank Fusion; co-authored an accepted COLIEE 2026 Workshop paper.",
  },
  {
    year: "Jan 2026-Present",
    title: "Software Team Member, STARR UAlberta",
    text: "Maintaining STARR's public Next.js website, reviewing pull requests, resolving frontend bugs, and managing Firestore-backed aerospace project content.",
  },
  {
    year: "Jun-Jul 2025",
    title: "Data Science Intern, Nxtra - Airtel",
    text: "Built a Python disk usage analysis tool to collect, clean, process, and summarize storage data across directories for technical reporting and operational decisions.",
  },
  {
    year: "2023-2027",
    title: "BSc Computing Science, University of Alberta",
    text: "Minor in East Asian Studies. Recipient of the International Admission Scholarship and Regional Excellence Scholarship.",
  },
];

const education = {
  school: "University of Alberta",
  degree: "BSc Computing Science",
  details: "Minor in East Asian Studies | Expected Dec 2027",
  scholarship: "$7,500 in scholarships",
};

const funFacts = [
  "I trained in Kathak dance for 5+ years!",
  "I am from Delhi, and my family comes from the Himalayas!",
  "K-pop influenced me to learn Korean!",
];

function SkillLogo({ icon, label }) {
  return (
    <svg className="skill-logo" role="img" viewBox="0 0 24 24">
      <title>{label}</title>
      <path d={icon.path} />
    </svg>
  );
}

function App() {
  const [theme, setTheme] = useState("light");
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [activeProject, setActiveProject] = useState(0);
  const [activeFact, setActiveFact] = useState(0);
  const [catAwake, setCatAwake] = useState(false);
  const [activeSkillGroup, setActiveSkillGroup] = useState(0);
  const [educationOpen, setEducationOpen] = useState(false);

  useEffect(() => {
    const onMove = (event) => {
      setCursor({
        x: Math.round(event.clientX),
        y: Math.round(event.clientY),
      });
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <main
      className="page-shell"
      data-theme={theme}
      style={{ "--cursor-x": `${cursor.x}px`, "--cursor-y": `${cursor.y}px` }}
    >
      <div className="cursor-glow" aria-hidden="true" />
      <div className="cat-cursor" aria-hidden="true">
        <span className="cursor-ear left" />
        <span className="cursor-ear right" />
        <span className="cursor-face">
          <span className="cursor-eye left" />
          <span className="cursor-eye right" />
          <span className="cursor-nose" />
        </span>
      </div>
      <nav className="topbar" aria-label="Main navigation">
        <a className="brand-mark" href="#home" aria-label="Go to home">
          <span className="cat-dot" />
          <span>{profile.name}</span>
        </a>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#story">Story</a>
          <a href={`mailto:${profile.email}`}>Contact</a>
          <button
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            className="theme-toggle"
            onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
            type="button"
          >
            <span className="theme-icon sun" aria-hidden="true" />
            <span className="theme-icon moon" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy">
          <h1>{profile.name}</h1>
          <p className="title-line">{profile.title}</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">
              See Work
            </a>
          </div>
        </div>

        <div className="profile-stage" aria-label="Portfolio profile preview">
          <div className="portrait-card">
            {profile.photo ? (
              <img alt={`${profile.name} portrait`} src={profile.photo} />
            ) : (
              <div className="photo-placeholder">
                <span>Photo</span>
                <strong>Drop your portrait here later</strong>
              </div>
            )}
          </div>

          <button
            className={`education-card ${educationOpen ? "open" : ""}`}
            onClick={() => setEducationOpen((current) => !current)}
            type="button"
          >
            <span>Education</span>
            <strong>{education.school}</strong>
            <p>{education.degree}</p>
            <small>{education.details}</small>
            <em>{education.scholarship}</em>
          </button>

          <div className="pixel-panel">
            <button
              aria-label={catAwake ? "Pixel cat is awake" : "Wake up the pixel cat"}
              className={`peek-cat ${catAwake ? "awake" : ""}`}
              onClick={(event) => {
                event.stopPropagation();
                setCatAwake((current) => !current);
              }}
              type="button"
            >
              <span className="peek-ear left" />
              <span className="peek-ear right" />
              <span className="peek-face">
                <span className="peek-eye left" />
                <span className="peek-eye right" />
                <span className="peek-nose" />
                <span className="peek-mouth" />
              </span>
              <span className="peek-paw left" />
              <span className="peek-paw right" />
            </button>
            <div className="status-window">
              <div className="window-bar">
                <span />
                <span />
                <span />
                <strong>fun.fact</strong>
              </div>
              <div className="status-preview">
                <div className="fact-copy" key={activeFact}>
                  <span>0{activeFact + 1}</span>
                  <p>{funFacts[activeFact]}</p>
                </div>
                <div className="fact-dots" aria-label={`Fun fact ${activeFact + 1} of ${funFacts.length}`}>
                  {funFacts.map((fact, index) => (
                    <span className={index === activeFact ? "active" : ""} key={fact} />
                  ))}
                </div>
                <button
                  className="pixel-control"
                  onClick={(event) => {
                    event.stopPropagation();
                    setActiveFact((current) => (current + 1) % funFacts.length);
                  }}
                  type="button"
                >
                  next
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="intro-band">
        <div>
          <p className="section-label">Focus</p>
          <h2>Curious, practical, and ready to build meaningful technology.</h2>
        </div>
        <p>
          I am a third-year Computing Science student at the University of Alberta interested in data science, AI,
          analytics, and software development. I enjoy turning complex problems into practical tools with Python, SQL,
          LLMs, and full-stack technologies, and I am excited to contribute to teams building products that solve
          problems that matter.
        </p>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading">
          <p className="section-label">Selected work</p>
          <h2>Projects with real systems, constraints, and users.</h2>
        </div>

        <div className="project-layout">
          <div className="project-tabs" role="tablist" aria-label="Project selector">
            {projects.map((project, index) => (
              <button
                className={activeProject === index ? "active" : ""}
                key={project.name}
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveProject(index);
                }}
                type="button"
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {project.name}
                <kbd>{["⌘1", "⌘2", "⌘3"][index]}</kbd>
              </button>
            ))}
          </div>

          <article className={`project-feature ${projects[activeProject].accent}`}>
            <div className="project-art" aria-hidden="true">
              <span className="window-dot one" />
              <span className="window-dot two" />
              <span className="window-dot three" />
              <div className="mini-chart">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="mini-cat">
                <span />
              </div>
            </div>
            <div>
              <p>{projects[activeProject].type}</p>
              <h3>{projects[activeProject].name}</h3>
              <span>{projects[activeProject].description}</span>
              <a className="project-link" href={projects[activeProject].href} target="_blank" rel="noreferrer">
                View Repository
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="skills-section" id="skills">
        <div className="section-heading">
          <p className="section-label">Capabilities</p>
          <h2>Technical stack across research and product builds.</h2>
        </div>

        <div className="skills-console">
          <div className="skill-tabs" role="tablist" aria-label="Skill categories">
            {skillGroups.map((group, index) => (
              <button
                className={activeSkillGroup === index ? "active" : ""}
                key={group.name}
                onClick={() => setActiveSkillGroup(index)}
                type="button"
              >
                <kbd>{group.shortcut}</kbd>
                {group.name}
              </button>
            ))}
          </div>

          <div className="skill-display" key={skillGroups[activeSkillGroup].name}>
            <div className="skill-display-header">
              <span>selected stack</span>
              <strong>{skillGroups[activeSkillGroup].name}</strong>
            </div>
            <p>{skillGroups[activeSkillGroup].summary}</p>
            <div className="skill-orbit">
              {skillGroups[activeSkillGroup].skills.map((skill, index) => (
                <button
                  className="skill-key"
                  key={skill.name}
                  style={{ "--delay": `${index * 0.06}s` }}
                  type="button"
                >
                  <span className="logo-key">
                    <SkillLogo icon={skill.icon} label={`${skill.name} logo`} />
                  </span>
                  <span>{skill.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="story-section" id="story">
        <div className="section-heading">
          <p className="section-label">Story arc</p>
          <h2>Experience, education, and research highlights.</h2>
        </div>
        <div className="timeline">
          {timeline.map((item) => (
            <article key={`${item.year}-${item.title}`}>
              <time>{item.year}</time>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section">
        <div>
          <p className="section-label">Contact</p>
          <h2>Open to software, data, AI/ML, and research opportunities.</h2>
        </div>
        <div className="contact-actions">
          {profile.socials.map((social) => (
            <a href={social.href} key={social.label} target={social.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              {social.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
