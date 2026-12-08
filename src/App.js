import React from "react";
import "./App.css";

const links = {
  github: "https://github.com/mohsenjahangir",
  linkedin: "https://www.linkedin.com/in/mohsenjahangir/",
  portfolio: "https://resume-mohsen.vercel.app",
  email: "mailto:jahangirimohsen10@gmail.com",
  cv: "/Mohsen-Jahangiri-CV.pdf"
};

const projects = [
  { number: "01", name: "GameBaz", preview: "https://image.thum.io/get/width/1200/crop/760/noanimate/https://gamebaz-pi.vercel.app/", type: "Game discovery platform", description: "A game discovery experience that helps players explore titles through a clean interface, searchable content, and responsive layouts.", stack: ["React 19", "TypeScript", "Vite", "Chakra UI"], tone: "violet", demo: "https://gamebaz-pi.vercel.app/", repo: "https://github.com/mohsenjahangir/gamebaz" },
  { number: "02", name: "Meal Tracker", preview: "https://image.thum.io/get/width/1200/crop/760/noanimate/https://meal-tracker-main.vercel.app/", type: "Nutrition tracking application", description: "A meal tracking app built with reusable React patterns, Context API, and custom hooks to make daily food logging straightforward.", stack: ["React 19", "TypeScript", "Context API", "Custom Hooks"], tone: "green", demo: "https://meal-tracker-main.vercel.app/", repo: "https://github.com/mohsenjahangir/meal-tracker-main" },
  { number: "03", name: "VELORE", preview: "https://image.thum.io/get/width/1200/crop/760/noanimate/https://velore-ten.vercel.app/", type: "Modern e-commerce experience", description: "A premium storefront concept with product discovery, responsive shopping flows, and modern data and state management.", stack: ["Next.js 15", "TypeScript", "Zustand", "TanStack Query"], tone: "blue", demo: "https://velore-ten.vercel.app/", repo: "https://github.com/mohsenjahangir/velore" }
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

function ProjectVisual({ tone, number, name, preview }) {
  return (
    <div className={"project-visual " + tone}>
      <img
        className="project-preview"
        src={preview}
        alt={name + " live project preview"}
        loading="lazy"
      />
      <div className="project-image-shade" />
      <div className="visual-top"><span /><span /><span /><small>PROJECT / {number}</small></div>
    </div>
  );
}

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Mohsen Jahangiri home"><span className="brand-mark">M.</span><span>MOHSEN JAHANGIRI</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a><a href="#experience">Experience</a><a href="#work">Selected work</a><a href="#skills">Skills</a>
        </nav>
        <a className="header-cta" href="#contact">Let's talk <ArrowUpRight /></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR FRONTEND OPPORTUNITIES</div>
            <h1>Building thoughtful<br /><em>digital experiences.</em></h1>
            <p className="hero-intro">I'm Mohsen — a frontend developer focused on React, Next.js, and TypeScript. I turn complex requirements into clear, fast, and maintainable web experiences.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowUpRight /></a>
              <a className="button button-quiet" href={links.cv} target="_blank" rel="noreferrer">View CV <ArrowUpRight /></a>
            </div>
            <div className="hero-socials">
              <a href={links.github} target="_blank" rel="noreferrer"><GithubIcon /> GitHub <ArrowUpRight /></a>
              <a href={links.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn <ArrowUpRight /></a>
              <a href={links.email}><span className="mail-icon">↗</span> Email <ArrowUpRight /></a>
            </div>
          </div>
          <div className="hero-art hero-photo-wrap">
            <div className="hero-photo-frame"><img className="hero-photo" src="/mohsen-profile-original.jpg.JPG" alt="Portrait of Mohsen Jahangiri" /></div>
            <div className="photo-caption"><span className="status-dot" /> MOHSEN JAHANGIRI <small>FRONTEND DEVELOPER</small></div>
            <div className="photo-index">MJ / 2026</div>
          </div>
          <div className="hero-bottom"><span>BASED IN IRAN · WORKING GLOBALLY</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="intro-strip" id="about">
          <div className="section-wrap intro-grid">
            <span className="section-kicker">01 / THE DEVELOPER</span>
            <div><h2>Good interfaces are more than pixels. They're <span>clear thinking, careful engineering,</span> and details that make the experience feel effortless.</h2><p>With nearly five years of professional experience, I work across the frontend lifecycle — from component architecture and API integration to performance, accessibility, and polished responsive UI.</p></div>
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
            <div className="section-heading work-heading"><div><span className="section-kicker">03 / SELECTED WORK</span><h2>Things I've<br /><em>been building.</em></h2></div><p>Three selected projects that demonstrate product thinking, frontend architecture, and polished user experiences.</p></div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <ProjectVisual tone={project.tone} number={project.number} name={project.name} preview={project.preview} />
                  <div className="project-meta"><span>{project.type}</span><span>{project.status || "COMPLETED PROJECT"}</span></div>
                  <h3>{project.name}</h3><p>{project.description}</p>
                  <div className="tag-row project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-links">{project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight /></a> : <span className="project-status">Development in progress</span>}<a href={project.repo} target="_blank" rel="noreferrer">Source code <ArrowUpRight /></a></div>
                </article>
              ))}
            </div>
            <div className="all-work-link"><a href={links.github} target="_blank" rel="noreferrer">Explore more on GitHub <ArrowUpRight /></a></div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading"><div><span className="section-kicker">04 / TOOLKIT</span><h2>My frontend<br /><em>toolkit.</em></h2></div><p>The tools I use to build reliable interfaces, manage application state, and collaborate effectively with product and engineering teams.</p></div>
          <div className="skills-grid">{skillGroups.map((group, index) => <div className="skill-group" key={group.title}><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><div className="skill-list">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div>
        </section>

        <section className="education-section">
          <div className="section-wrap education-grid"><div><span className="section-kicker">05 / EDUCATION</span><h2>Always<br /><em>learning.</em></h2></div><div className="education-list"><article><span>2023 — PRESENT</span><div><h3>Master's Degree · International Law</h3><p>Payame Noor University</p></div></article><article><span>2017 — 2020</span><div><h3>Bachelor's Degree · Information Technology</h3><p>Islamic Azad University</p></div></article><article><span>LANGUAGES</span><div><h3>Azerbaijani · Native</h3><h3>English · Professional working proficiency</h3></div></article></div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner"><span className="section-kicker">06 / NEXT STEP</span><p className="contact-pretitle">HAVE A PROJECT OR AN OPPORTUNITY?</p><h2>Let's build<br /><em>something useful.</em></h2><a className="button button-primary contact-button" href={links.email}>Get in touch <ArrowUpRight /></a><div className="contact-details"><a href={links.email}>jahangirimohsen10@gmail.com</a><a href="tel:+989364358506">+98 936 435 8506</a><a href={links.cv} target="_blank" rel="noreferrer">Download CV ↓</a></div></div>
        </section>
      </main>

      <footer className="site-footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">M.</span><span>MOHSEN JAHANGIRI</span></a><span>DESIGNED & BUILT WITH CARE · 2026</span><div><a href={links.github} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight /></a><a href={links.linkedin} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight /></a></div></div></footer>
    </div>
  );
}

export default App;
