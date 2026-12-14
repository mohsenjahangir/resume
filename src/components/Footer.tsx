import { links } from "../data/profile";
import { ArrowUpRight } from "./Icons";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
        <a className="brand" href="#home">
          <span className="brand-mark">M.</span>
          <span>MOHSEN JAHANGIRI</span>
        </a>
        <span>DESIGNED &amp; BUILT WITH CARE · 2026</span>
        <div>
          <a href={links.github} target="_blank" rel="noreferrer">
            GITHUB <ArrowUpRight />
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            LINKEDIN <ArrowUpRight />
          </a>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            BACK TO TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
