import { useState } from "react";
import type { Project } from "../data/projects";
import { pad2 } from "../lib/projects";
import { ArrowUpRight } from "./Icons";

const SCREENSHOT_SERVICE = "https://image.thum.io/get/maxAge/0/width/1600/crop/1000/noanimate/";

export default function ProjectVisual({ project, total }: { project: Project; total: number }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={"project-visual " + project.tone}>
      {failed ? (
        // The screenshot comes from a third-party service; if it is blocked or down, show a clean typographic card.
        <div className="project-visual-fallback" role="img" aria-label={`${project.name} preview unavailable`}>
          <strong>{project.name}</strong>
          <span>{project.type}</span>
        </div>
      ) : (
        <img
          src={SCREENSHOT_SERVICE + (project.preview ?? project.demo)}
          alt={project.name + " website preview"}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
      <span className="visual-number">
        {project.number} / {pad2(total)}
      </span>
      <a className="visual-open" href={project.demo} target="_blank" rel="noreferrer" aria-label={"Open " + project.name + " live website"}>
        <ArrowUpRight />
      </a>
    </div>
  );
}
