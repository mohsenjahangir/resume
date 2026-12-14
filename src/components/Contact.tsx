import { links } from "../data/profile";
import { ArrowUpRight } from "./Icons";

export default function Contact({ copied, onCopyEmail }: { copied: boolean; onCopyEmail: () => void }) {
  return (
    <section className="contact-section" id="contact">
      <div className="section-wrap contact-inner">
        <span className="section-kicker">06 / NEXT STEP</span>
        <p className="contact-pretitle">HAVE A PROJECT OR AN OPPORTUNITY?</p>
        <h2>
          Let&apos;s build
          <br />
          <em>something useful.</em>
        </h2>
        <a className="button button-primary contact-button" href={"mailto:" + links.email}>
          Get in touch <ArrowUpRight />
        </a>
        <div className="contact-details">
          <button type="button" onClick={onCopyEmail}>
            {copied ? "Email copied!" : links.email}
          </button>
          <a href={"tel:" + links.phone}>{links.phoneDisplay}</a>
          <a href={links.cv} target="_blank" rel="noreferrer" download>
            Download résumé ↓
          </a>
        </div>
      </div>
    </section>
  );
}
