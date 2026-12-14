import { useRef } from "react";
import type { Project } from "../data/projects";
import { useModalBehavior } from "../hooks/useModalBehavior";
import { ArrowUpRight } from "./Icons";

export default function CaseStudyDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLElement>(null);
  useModalBehavior(ref, true, onClose);
  return (
    <div
      className="overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section ref={ref} tabIndex={-1} className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-title">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close case study">
          ×
        </button>
        <span className="section-kicker">PROJECT CASE STUDY / {project.number}</span>
        <p className="case-type">{project.type}</p>
        <h2 id="case-title">{project.name}</h2>
        <p className="case-description">{project.description}</p>
        <div className="case-block">
          <h3>The challenge</h3>
          <p>{project.challenge}</p>
        </div>
        <div className="case-block">
          <h3>Implementation &amp; decisions</h3>
          <ul>
            {project.decisions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="case-block">
          <h3>Key features</h3>
          <div className="case-highlights">
            {project.highlights.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
        <div className="tag-row case-stack">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="case-actions">
          <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer">
            Open live project <ArrowUpRight />
          </a>
          <a className="button button-quiet" href={project.repo} target="_blank" rel="noreferrer">
            View source code <ArrowUpRight />
          </a>
        </div>
      </section>
    </div>
  );
}
