import { useMemo, useState } from "react";
import { projects, type Project } from "../data/projects";
import { links } from "../data/profile";
import { parseStringArray, useLocalStorage } from "../hooks/useLocalStorage";
import { PROJECT_FILTERS, countByFilter, filterProjects, pad2, stateAndData, toggleItem, type ProjectFilter } from "../lib/projects";
import { ArrowUpRight } from "./Icons";
import ProjectCard from "./ProjectCard";

const SAVED_KEY = "portfolio:saved-projects:v1";
const NO_SAVED: string[] = [];
const parseSaved = (raw: unknown) => parseStringArray(raw);

export default function ProjectsSection({ onOpenCaseStudy }: { onOpenCaseStudy: (project: Project) => void }) {
  const [framework, setFramework] = useState<ProjectFilter>("All");
  const [search, setSearch] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [saved, setSaved] = useLocalStorage<string[]>(SAVED_KEY, NO_SAVED, parseSaved);

  const visible = useMemo(() => filterProjects(projects, { framework, search, savedOnly, saved }), [framework, search, savedOnly, saved]);
  const total = projects.length;

  return (
    <section className="work-section" id="work">
      <div className="section-wrap">
        <div className="section-heading work-heading">
          <div>
            <span className="section-kicker">03 / SELECTED WORK</span>
            <h2>
              Things I&apos;ve
              <br />
              <em>been building.</em>
            </h2>
          </div>
          <p>Explore the product decisions, implementation details, and technical challenges behind each project.</p>
        </div>

        <div className="project-toolbar">
          <div className="filter-group" role="group" aria-label="Filter projects by framework">
            {PROJECT_FILTERS.map((option) => (
              <button type="button" key={option} className={framework === option ? "selected" : ""} onClick={() => setFramework(option)} aria-pressed={framework === option}>
                {option}
                <span>{countByFilter(projects, option)}</span>
              </button>
            ))}
          </div>
          <label className="project-search">
            <span aria-hidden="true">⌕</span>
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search projects or tech…" aria-label="Search projects or technologies" />
          </label>
          <div className="project-toolbar-actions">
            <button type="button" className={savedOnly ? "active" : ""} onClick={() => setSavedOnly((value) => !value)} aria-pressed={savedOnly}>
              ♥ Saved ({saved.length})
            </button>
            <button type="button" className={compareOpen ? "active" : ""} onClick={() => setCompareOpen((value) => !value)} aria-expanded={compareOpen} aria-controls="project-compare">
              ⇄ Compare stack
            </button>
          </div>
          <span className="project-count" aria-live="polite">
            SHOWING {pad2(visible.length)} / {pad2(total)}
          </span>
        </div>

        <div className="project-grid">
          {visible.map((project) => (
            <ProjectCard key={project.number} project={project} total={total} saved={saved.includes(project.number)} onToggleSaved={(number) => setSaved((current) => toggleItem(current, number))} onOpenCaseStudy={onOpenCaseStudy} />
          ))}
        </div>

        {compareOpen && (
          <div className="project-compare" id="project-compare">
            <div>
              <span className="section-kicker">A QUICK TECHNICAL COMPARISON</span>
              <h3>Different problems. Different tools.</h3>
            </div>
            <div className="compare-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Project</th>
                    <th scope="col">Framework</th>
                    <th scope="col">Core focus</th>
                    <th scope="col">State / data</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <tr key={project.number}>
                      <th scope="row">{project.name}</th>
                      <td>{project.category}</td>
                      <td>{project.type}</td>
                      <td>{stateAndData(project)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {visible.length === 0 && (
          <div className="project-empty" role="status">
            {savedOnly && saved.length === 0 ? "You haven't saved any projects yet. Use “Save project” on a card to collect them here." : "No projects match that search. Try another name or technology."}
          </div>
        )}
        <div className="all-work-link">
          <a href={links.github} target="_blank" rel="noreferrer">
            Explore more on GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
