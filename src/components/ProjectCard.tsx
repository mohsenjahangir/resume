import type { Project } from "../data/projects";
import { ArrowUpRight } from "./Icons";
import ProjectVisual from "./ProjectVisual";

type Props = {
  project: Project;
  total: number;
  saved: boolean;
  onToggleSaved: (number: string) => void;
  onOpenCaseStudy: (project: Project) => void;
};

export default function ProjectCard({ project, total, saved, onToggleSaved, onOpenCaseStudy }: Props) {
  return (
    <article className="project-card">
      <div className="project-visual-wrap">
        <ProjectVisual project={project} total={total} />
        <button
          type="button"
          className={"project-save " + (saved ? "is-saved" : "")}
          onClick={() => onToggleSaved(project.number)}
          aria-pressed={saved}
          aria-label={(saved ? "Remove " : "Save ") + project.name}
        >
          {saved ? "♥ Saved" : "♡ Save project"}
        </button>
      </div>
      <div className="project-meta">
        <span>{project.type}</span>
        <span>{project.category.toUpperCase()}</span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="tag-row project-tags">
        {project.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="project-links">
        <button type="button" onClick={() => onOpenCaseStudy(project)} aria-haspopup="dialog">
          Case study <ArrowUpRight />
        </button>
        <a href={project.demo} target="_blank" rel="noreferrer">
          Live demo <ArrowUpRight />
        </a>
        <a href={project.repo} target="_blank" rel="noreferrer">
          Source code <ArrowUpRight />
        </a>
      </div>
    </article>
  );
}
