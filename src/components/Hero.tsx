import { links } from "../data/profile";
import { ArrowUpRight, GithubIcon, LinkedinIcon } from "./Icons";

export default function Hero({ copied, onCopyEmail }: { copied: boolean; onCopyEmail: () => void }) {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="status-dot" /> FRONTEND DEVELOPER · REACT / NEXT.JS
        </div>
        <h1>
          Building thoughtful
          <br />
          <em>digital experiences.</em>
        </h1>
        <p className="hero-intro">
          I&apos;m Mohsen — a frontend developer focused on React, Next.js, and TypeScript. I turn complex requirements into
          clear, fast, and maintainable web experiences.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore my work <ArrowUpRight />
          </a>
          <a className="button button-quiet" href={links.cv} target="_blank" rel="noreferrer">
            View résumé <ArrowUpRight />
          </a>
        </div>
        <div className="hero-socials">
          <a href={links.github} target="_blank" rel="noreferrer">
            <GithubIcon /> GitHub <ArrowUpRight />
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            <LinkedinIcon /> LinkedIn <ArrowUpRight />
          </a>
          <button type="button" onClick={onCopyEmail}>
            <span className="mail-icon">↗</span> {copied ? "Email copied!" : "Copy email"} <ArrowUpRight />
          </button>
        </div>
      </div>
      <div className="hero-art hero-photo-wrap">
        <div className="hero-photo-frame">
          <img
            className="hero-photo"
            src="/images/portrait-460.webp"
            srcSet="/images/portrait-460.webp 460w, /images/portrait-920.webp 920w"
            sizes="(max-width: 700px) 90vw, 460px"
            width={460}
            height={500}
            fetchPriority="high"
            decoding="async"
            alt="Portrait of Mohsen Jahangiri"
          />
        </div>
        <div className="photo-caption">
          <span className="status-dot" /> MOHSEN JAHANGIRI <small>FRONTEND DEVELOPER</small>
        </div>
        <div className="photo-index">MJ / 2026</div>
      </div>
      <div className="hero-bottom">
        <span>BASED IN IRAN · WORKING GLOBALLY</span>
        <a href="#about">SCROLL TO EXPLORE ↓</a>
      </div>
    </section>
  );
}
