import type { Project, ProjectCategory } from "../data/projects";

export type ProjectFilter = "All" | ProjectCategory;
export const PROJECT_FILTERS: ProjectFilter[] = ["All", "React", "Next.js", "Automation"];

export type ProjectQuery = { framework: ProjectFilter; search: string; savedOnly: boolean; saved: string[] };

export function filterProjects(projects: Project[], query: ProjectQuery): Project[] {
  const needle = query.search.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesFramework = query.framework === "All" || project.category === query.framework;
    const haystack = [project.name, project.type, project.description, ...project.stack].join(" ").toLowerCase();
    return (
      matchesFramework &&
      haystack.includes(needle) &&
      (!query.savedOnly || query.saved.includes(project.number))
    );
  });
}

export function countByFilter(projects: Project[], filter: ProjectFilter): number {
  return filter === "All" ? projects.length : projects.filter((project) => project.category === filter).length;
}

const STATE_TOOLS = /zustand|context|tanstack|chakra|supabase|zod/i;

/** The state-management and data tooling a project uses, for the comparison table. */
export function stateAndData(project: Project): string {
  return project.stack.filter((item) => STATE_TOOLS.test(item)).join(" · ") || "Component state";
}

export function toggleItem(list: string[], item: string): string[] {
  return list.includes(item) ? list.filter((existing) => existing !== item) : [...list, item];
}

export const pad2 = (value: number) => String(value).padStart(2, "0");
