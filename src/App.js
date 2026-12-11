import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const links = {
  github: "https://github.com/mohsenjahangir",
  linkedin: "https://www.linkedin.com/in/mohsenjahangir/",
  email: "jahangirimohsen10@gmail.com",
  cv: "/Mohsen-Jahangiri-CV.pdf"
};

const projects = [
  {
    number: "01", name: "GameBaz", category: "React", type: "Game discovery platform",
    description: "A game discovery experience with searchable content, flexible filtering, saved games, and a responsive browsing experience.",
    stack: ["React 19", "TypeScript", "Vite", "Chakra UI"],
    tone: "violet", demo: "https://gamebaz-pi.vercel.app/", repo: "https://github.com/mohsenjahangir/gamebaz",
    challenge: "Make a growing game catalogue easy to explore without overwhelming the user.",
    decisions: ["Added multi-criteria sorting and adjustable page sizes to support different browsing habits.", "Built grid and list layouts, keyboard search shortcuts, and clearer active-filter feedback.", "Added saved-game export and shareable game links to make discovery more useful beyond a single visit."],
    highlights: ["Search and filtering", "Grid and list views", "Saved games and export", "Keyboard-friendly navigation"]
  },
  {
    number: "02", name: "Meal Tracker", category: "React", type: "Nutrition tracking application",
    description: "A meal tracking app using reusable React patterns, Context API, custom hooks, and validated API data.",
    stack: ["React 19", "TypeScript", "Context API", "Custom Hooks"],
    tone: "green", demo: "https://meal-tracker-main.vercel.app/", repo: "https://github.com/mohsenjahangir/meal-tracker-main",
    challenge: "Keep everyday meal logging straightforward while handling asynchronous recipe data and persistent daily progress.",
    decisions: ["Used a debounced search and AbortController to avoid stale recipe requests.", "Added runtime validation for API responses before treating external data as typed application data.", "Implemented reusable meal templates, configurable hydration goals, and exportable daily journals."],
    highlights: ["Debounced recipe search", "Runtime data validation", "Meal templates", "Water and calorie goals", "CSV and JSON journal export"]
  },
  {
    number: "03", name: "VELORE", category: "Next.js", type: "Modern e-commerce experience",
    description: "A premium storefront concept with product discovery, shopping flows, and stateful cart and wishlist experiences.",
    stack: ["Next.js", "TypeScript", "Zustand", "TanStack Query"],
    tone: "blue", demo: "https://velore-ten.vercel.app/", repo: "https://github.com/mohsenjahangir/velore",
    challenge: "Create a cohesive shopping journey from product discovery through cart and wishlist management.",
    decisions: ["Added recently viewed products and product size guidance to support product evaluation.", "Made cart state more actionable with shipping progress, save-for-later, and clear-cart confirmation.", "Added export actions for cart and wishlist data."],
    highlights: ["Product size guide", "Recently viewed products", "Shipping progress", "Save for later", "Cart and wishlist utilities"]
  },
  {
    number: "04", name: "AI News Telegram Automation", category: "Automation", type: "AI-powered news publishing pipeline",
    description: "An automated editorial pipeline that turns AI-industry RSS coverage into concise, source-grounded Telegram posts, with AI-assisted writing, media processing, and scheduled publishing.",
    stack: ["Python 3.12", "Gemini API", "Cloudflare Workers AI", "GitHub Actions", "Telegram Bot API", "FFmpeg"],
    tone: "violet", demo: "https://t.me/FuckingAINews", preview: "https://github.com/mohsenjahangir/ai-news-telegram", repo: "https://github.com/mohsenjahangir/ai-news-telegram",
    challenge: "Build a low-cost, hands-off publishing workflow that discovers relevant AI news, avoids duplicate stories, produces engaging but evidence-grounded summaries, and publishes media-rich posts to a public Telegram channel.",
    decisions: ["Aggregated AI-industry coverage from RSS and Atom feeds, then ranked stories by relevance and recency while tracking previously published URLs.", "Used Gemini for editorial summaries with Cloudflare Workers AI as a fallback, and constrained summaries to the supplied publisher headline and description to reduce unsupported claims.", "Designed a media pipeline that prioritizes relevant rights-cleared assets, uses generated artwork as a fallback, and processes video with FFmpeg before Telegram delivery.", "Automated publishing through GitHub Actions with scheduled and manual runs, while persisting publication and writing-history data to reduce duplicates and repetitive copy."],
    highlights: ["RSS / Atom news aggregation", "AI-assisted editorial summaries", "Gemini + Cloudflare fallback", "Duplicate-story prevention", "Rights-aware media selection", "FFmpeg video processing", "Scheduled Telegram publishing"]
  }
];

const skillGroups = [
  { title: "Core", items: ["JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "HTML5", "CSS3"] },
  { title: "State & Data", items: ["Redux Toolkit", "Zustand", "Context API", "TanStack Query", "REST APIs", "GraphQL", "Axios"] },
  { title: "UI Engineering", items: ["Tailwind CSS", "Material UI", "Chakra UI", "Responsive Design", "Accessibility"] },
  { title: "Tools & Workflow", items: ["Git", "GitHub", "Vite", "Webpack", "ESLint", "Agile / Scrum", "Code Review"] }
];

function ArrowUpRight() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" /></svg>;
}
function GithubIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.2 14 3.6a13.2 13.2 0 0 0-7 0C3.5 1.2 2.3 1.5 2.3 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 .8 8.7c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 6 18.1V22" /></svg>;
}
function LinkedinIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 8.5V20M4.5 4v.1M9.5 20v-6.2c0-2.2 1.3-3.5 3.2-3.5s3.2 1.3 3.2 3.5V20M9.5 10.5V20M2.5 8.5h4M7.5 4a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>;
}
function ProjectVisual({ project }) {
  return <div className={"project-visual " + project.tone}>
    <img src={"https://image.thum.io/get/maxAge/0/width/1600/crop/1000/noanimate/" + (project.preview || project.demo)} alt={project.name + " website preview"} loading="lazy" />
    <span className="visual-number">{project.number} / 04</span>
    <a className="visual-open" href={project.demo} target="_blank" rel="noreferrer" aria-label={"Open " + project.name + " live website"}><ArrowUpRight /></a>
  </div>;
}

function App() {
  const [filter, setFilter] = useState("All");
  const [projectSearch, setProjectSearch] = useState("");
  const [savedProjects, setSavedProjects] = useState(() => { try { const value = JSON.parse(localStorage.getItem("portfolio:saved-projects:v1") || "[]"); return Array.isArray(value) ? value.filter(item => typeof item === "string") : []; } catch { return []; } });
  const [savedOnly, setSavedOnly] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [commandOpen, setCommandOpen] = useState(false);

  const visibleProjects = useMemo(() => projects.filter(project => {
    const matchesFramework = filter === "All" || project.category === filter;
    const haystack = [project.name, project.type, project.description, ...project.stack].join(" ").toLowerCase();
    const matchesSearch = haystack.includes(projectSearch.trim().toLowerCase());
    const matchesSaved = !savedOnly || savedProjects.includes(project.number);
    return matchesFramework && matchesSearch && matchesSaved;
  }), [filter, projectSearch, savedOnly, savedProjects]);

  useEffect(() => { try { localStorage.setItem("portfolio:saved-projects:v1", JSON.stringify(savedProjects)); } catch { /* Saved locally when storage is available. */ } }, [savedProjects]);
  const toggleSavedProject = number => setSavedProjects(current => current.includes(number) ? current.filter(item => item !== number) : [...current, number]);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    const sections = ["home", "about", "experience", "work", "skills", "contact"]
      .map(id => document.getElementById(id)).filter(Boolean);
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, .2, .5] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(value => !value);
      }
      if (event.key === "Escape") {
        setSelectedProject(null);
        setCommandOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("modal-open", Boolean(selectedProject || commandOpen));
    return () => document.body.classList.remove("modal-open");
  }, [selectedProject, commandOpen]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch (error) {
      window.location.href = "mailto:" + links.email;
    }
  };

  const closeMenu = () => setMenuOpen(false);
  const navItems = [["about", "About"], ["experience", "Experience"], ["work", "Selected work"], ["skills", "Skills"]];
  const commandItems = [
    { label: "Selected work", detail: "Explore projects", href: "#work" },
    { label: "Experience", detail: "Professional background", href: "#experience" },
    { label: "Technical skills", detail: "Frontend toolkit", href: "#skills" },
    { label: "Contact", detail: "Start a conversation", href: "#contact" },
    { label: "Download résumé", detail: "PDF document", href: links.cv, external: true },
    { label: "GitHub", detail: "Source code and repositories", href: links.github, external: true },
    { label: "LinkedIn", detail: "Professional profile", href: links.linkedin, external: true }
  ];

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="reading-progress" style={{ width: scrollProgress + "%" }} />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Mohsen Jahangiri home"><span className="brand-mark">M.</span><span>MOHSEN JAHANGIRI</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(([id, label]) => <a className={activeSection === id ? "active" : ""} href={"#" + id} key={id}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="command-trigger" onClick={() => setCommandOpen(true)} aria-label="Open quick navigation"><span>⌘ K</span></button>
          <a className="header-cta" href="#contact">Let's talk <ArrowUpRight /></a>
          <button className={"menu-toggle " + (menuOpen ? "is-open" : "")} onClick={() => setMenuOpen(value => !value)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}><span /><span /></button>
        </div>
        {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map(([id, label]) => <a href={"#" + id} key={id} onClick={closeMenu}>{label}</a>)}
          <a href={links.cv} target="_blank" rel="noreferrer" onClick={closeMenu}>View résumé ↗</a>
        </nav>}
      </header>

      <main id="main-content">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> FRONTEND DEVELOPER · REACT / NEXT.JS</div>
            <h1>Building thoughtful<br /><em>digital experiences.</em></h1>
            <p className="hero-intro">I'm Mohsen — a frontend developer focused on React, Next.js, and TypeScript. I turn complex requirements into clear, fast, and maintainable web experiences.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowUpRight /></a>
              <a className="button button-quiet" href={links.cv} target="_blank" rel="noreferrer">View résumé <ArrowUpRight /></a>
            </div>
            <div className="hero-socials">
              <a href={links.github} target="_blank" rel="noreferrer"><GithubIcon /> GitHub <ArrowUpRight /></a>
              <a href={links.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn <ArrowUpRight /></a>
              <button onClick={copyEmail}><span className="mail-icon">↗</span> {copied ? "Email copied!" : "Copy email"} <ArrowUpRight /></button>
            </div>
          </div>
          <div className="hero-art hero-photo-wrap">
            <div className="hero-photo-frame"><img className="hero-photo" src="/mohsen-profile-original.jpg.JPG" alt="Portrait of Mohsen Jahangiri" /></div>
            <div className="photo-caption"><span className="status-dot" /> MOHSEN JAHANGIRI <small>FRONTEND DEVELOPER</small></div>
            <div className="photo-index">MJ / 2026</div>
          </div>
          <div className="hero-bottom"><span>BASED IN IRAN · WORKING GLOBALLY</span><a href="#about">SCROLL TO EXPLORE ↓</a></div>
        </section>

        <section className="intro-strip" id="about">
          <div className="section-wrap intro-grid">
            <span className="section-kicker">01 / THE DEVELOPER</span>
            <div><h2>Good interfaces are more than pixels. They're <span>clear thinking, careful engineering,</span> and details that make the experience feel effortless.</h2><p>With professional frontend experience, I work across the development lifecycle — from component architecture and API integration to performance, accessibility, and polished responsive UI.</p></div>
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <div className="section-heading"><div><span className="section-kicker">02 / EXPERIENCE</span><h2>Where I've made<br /><em>an impact.</em></h2></div><p>Building products with teams, improving existing systems, and making the web work better for people.</p></div>
          <div className="timeline">
            <article className="timeline-item"><div className="timeline-date">APR 2024 — MAY 2026</div><div className="timeline-main"><h3>Frontend Developer</h3><div className="company">Sina Idea Graph <span>·</span> Professional experience</div><ul><li>Developed scalable web applications with Next.js, TypeScript, App Router, and server-side rendering.</li><li>Implemented client and server state patterns using Redux Toolkit, Zustand, and TanStack Query.</li><li>Built reusable responsive interfaces and contributed to UX improvements associated with a 25% increase in user engagement.</li></ul><div className="tag-row"><span>Next.js</span><span>TypeScript</span><span>Redux Toolkit</span><span>Zustand</span><span>TanStack Query</span></div></div></article>
            <article className="timeline-item"><div className="timeline-date">JUL 2021 — APR 2024</div><div className="timeline-main"><h3>Frontend Developer</h3><div className="company">Finetel <span>·</span> Professional experience</div><ul><li>Developed web application features with React, Next.js, and TypeScript.</li><li>Integrated RESTful APIs and GraphQL services into frontend applications.</li><li>Contributed to performance improvements that reduced page load time by approximately 30%.</li></ul><div className="tag-row"><span>React</span><span>Next.js</span><span>GraphQL</span><span>REST APIs</span><span>Material UI</span></div></div></article>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-wrap">
            <div className="section-heading work-heading"><div><span className="section-kicker">03 / SELECTED WORK</span><h2>Things I've<br /><em>been building.</em></h2></div><p>Explore the product decisions, implementation details, and technical challenges behind each project.</p></div>
            <div className="project-toolbar"><div className="filter-group" role="group" aria-label="Filter projects by framework">
              {["All", "React", "Next.js", "Automation"].map(option => <button key={option} className={filter === option ? "selected" : ""} onClick={() => setFilter(option)} aria-pressed={filter === option}>{option}<span>{option === "All" ? projects.length : projects.filter(project => project.category === option).length}</span></button>)}
            </div><label className="project-search"><span>⌕</span><input value={projectSearch} onChange={event => setProjectSearch(event.target.value)} placeholder="Search projects or tech…" aria-label="Search projects or technologies" /></label><div className="project-toolbar-actions"><button className={savedOnly ? "active" : ""} onClick={() => setSavedOnly(value => !value)} aria-pressed={savedOnly}>♥ Saved ({savedProjects.length})</button><button className={compareOpen ? "active" : ""} onClick={() => setCompareOpen(value => !value)} aria-expanded={compareOpen}>⇄ Compare stack</button></div><span className="project-count">SHOWING {visibleProjects.length} / 04</span></div>
            <div className="project-grid">
              {visibleProjects.map(project => <article className="project-card" key={project.number}>
                <div className="project-visual-wrap"><ProjectVisual project={project} /><button className={"project-save " + (savedProjects.includes(project.number) ? "is-saved" : "")} onClick={() => toggleSavedProject(project.number)} aria-label={(savedProjects.includes(project.number) ? "Remove " : "Save ") + project.name}>{savedProjects.includes(project.number) ? "♥ Saved" : "♡ Save project"}</button></div>
                <div className="project-meta"><span>{project.type}</span><span>{project.category.toUpperCase()}</span></div>
                <h3>{project.name}</h3><p>{project.description}</p>
                <div className="tag-row project-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                <div className="project-links"><button onClick={() => setSelectedProject(project)}>Case study <ArrowUpRight /></button><a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight /></a><a href={project.repo} target="_blank" rel="noreferrer">Source code <ArrowUpRight /></a></div>
              </article>)}
            </div>
            {compareOpen && <div className="project-compare"><div><span className="section-kicker">A QUICK TECHNICAL COMPARISON</span><h3>Different problems. Different tools.</h3></div><div className="compare-table-wrap"><table><thead><tr><th>Project</th><th>Framework</th><th>Core focus</th><th>State / data</th></tr></thead><tbody>{projects.map(project => <tr key={project.number}><td>{project.name}</td><td>{project.category}</td><td>{project.type}</td><td>{project.stack.filter(item => /zustand|context|tanstack|chakra|supabase/i.test(item)).join(" · ") || "Component state"}</td></tr>)}</tbody></table></div></div>}
            {visibleProjects.length === 0 && <div className="project-empty">No projects match that search. Try another name or technology.</div>}
            <div className="all-work-link"><a href={links.github} target="_blank" rel="noreferrer">Explore more on GitHub <ArrowUpRight /></a></div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading"><div><span className="section-kicker">04 / TOOLKIT</span><h2>My frontend<br /><em>toolkit.</em></h2></div><p>The tools I use to build reliable interfaces, manage application state, and collaborate effectively with product and engineering teams.</p></div>
          <div className="skills-grid">{skillGroups.map((group, index) => <div className="skill-group" key={group.title}><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><div className="skill-list">{group.items.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</div>
        </section>

        <section className="education-section">
          <div className="section-wrap education-grid"><div><span className="section-kicker">05 / EDUCATION</span><h2>Always<br /><em>learning.</em></h2></div><div className="education-list"><article><span>2023 — PRESENT</span><div><h3>Master's Degree · International Law</h3><p>Payame Noor University</p></div></article><article><span>2017 — 2020</span><div><h3>Bachelor's Degree · Information Technology</h3><p>Islamic Azad University</p></div></article><article><span>LANGUAGES</span><div><h3>Azerbaijani · Native</h3><h3>English · Professional working proficiency</h3></div></article></div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner"><span className="section-kicker">06 / NEXT STEP</span><p className="contact-pretitle">HAVE A PROJECT OR AN OPPORTUNITY?</p><h2>Let's build<br /><em>something useful.</em></h2><a className="button button-primary contact-button" href={"mailto:" + links.email}>Get in touch <ArrowUpRight /></a><div className="contact-details"><button onClick={copyEmail}>{copied ? "Email copied!" : links.email}</button><a href="tel:+989364358506">+98 936 435 8506</a><a href={links.cv} target="_blank" rel="noreferrer">Download résumé ↓</a></div></div>
        </section>
      </main>

      <footer className="site-footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">M.</span><span>MOHSEN JAHANGIRI</span></a><span>DESIGNED & BUILT WITH CARE · 2026</span><div><a href={links.github} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight /></a><a href={links.linkedin} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight /></a><button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>BACK TO TOP ↑</button></div></div></footer>

      {selectedProject && <div className="overlay" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
        <section className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-title">
          <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close case study">×</button>
          <span className="section-kicker">PROJECT CASE STUDY / {selectedProject.number}</span>
          <p className="case-type">{selectedProject.type}</p><h2 id="case-title">{selectedProject.name}</h2>
          <p className="case-description">{selectedProject.description}</p>
          <div className="case-block"><h3>The challenge</h3><p>{selectedProject.challenge}</p></div>
          <div className="case-block"><h3>Implementation & decisions</h3><ul>{selectedProject.decisions.map(item => <li key={item}>{item}</li>)}</ul></div>
          <div className="case-block"><h3>Key features</h3><div className="case-highlights">{selectedProject.highlights.map(item => <span key={item}>{item}</span>)}</div></div>
          <div className="tag-row case-stack">{selectedProject.stack.map(item => <span key={item}>{item}</span>)}</div>
          <div className="case-actions"><a className="button button-primary" href={selectedProject.demo} target="_blank" rel="noreferrer">Open live project <ArrowUpRight /></a><a className="button button-quiet" href={selectedProject.repo} target="_blank" rel="noreferrer">View source code <ArrowUpRight /></a></div>
        </section>
      </div>}

      {commandOpen && <div className="overlay command-overlay" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setCommandOpen(false); }}>
        <section className="command-panel" role="dialog" aria-modal="true" aria-label="Quick navigation">
          <div className="command-heading"><span>QUICK NAVIGATION</span><button onClick={() => setCommandOpen(false)}>ESC</button></div>
          {commandItems.map(item => <a key={item.label} href={item.href} target={item.external ? "_blank" : undefined} rel="noreferrer" onClick={() => setCommandOpen(false)}><span>{item.label}</span><small>{item.detail}</small><ArrowUpRight /></a>)}
          <p>Press <kbd>Ctrl</kbd> + <kbd>K</kbd> or <kbd>⌘</kbd> + <kbd>K</kbd> to open this menu.</p>
        </section>
      </div>}
    </div>
  );
}

export default App;
