import { describe, expect, it } from "vitest";
import { projects } from "../data/projects";
import { countByFilter, filterProjects, pad2, stateAndData, toggleItem, type ProjectQuery } from "./projects";

const base: ProjectQuery = { framework: "All", search: "", savedOnly: false, saved: [] };

describe("filterProjects", () => {
  it("returns every project by default", () => {
    expect(filterProjects(projects, base)).toHaveLength(projects.length);
  });
  it("filters by framework category", () => {
    const next = filterProjects(projects, { ...base, framework: "Next.js" });
    expect(next.map((p) => p.name)).toEqual(["VELORE"]);
  });
  it("searches names, descriptions and stack case-insensitively", () => {
    expect(filterProjects(projects, { ...base, search: "  ffmpeg " }).map((p) => p.number)).toEqual(["04"]);
    expect(filterProjects(projects, { ...base, search: "ZUSTAND" }).map((p) => p.name)).toEqual(["VELORE"]);
  });
  it("shows only saved projects when requested", () => {
    expect(filterProjects(projects, { ...base, savedOnly: true, saved: ["02"] }).map((p) => p.name)).toEqual(["Meal Tracker"]);
    expect(filterProjects(projects, { ...base, savedOnly: true })).toEqual([]);
  });
  it("combines filters", () => {
    expect(filterProjects(projects, { ...base, framework: "React", search: "chakra" }).map((p) => p.name)).toEqual(["GameBaz"]);
  });
});

describe("helpers", () => {
  it("counts projects per filter", () => {
    expect(countByFilter(projects, "All")).toBe(projects.length);
    expect(countByFilter(projects, "React")).toBe(2);
  });
  it("describes state tooling, falling back to component state", () => {
    expect(stateAndData(projects[2])).toBe("Zustand · TanStack Query");
    expect(stateAndData(projects[3])).toBe("Component state");
  });
  it("toggles list items and pads numbers", () => {
    expect(toggleItem(["a"], "b")).toEqual(["a", "b"]);
    expect(toggleItem(["a", "b"], "a")).toEqual(["b"]);
    expect(pad2(4)).toBe("04");
  });
});

describe("project data integrity", () => {
  it("has unique numbers and well-formed links for every project", () => {
    expect(new Set(projects.map((p) => p.number)).size).toBe(projects.length);
    for (const project of projects) {
      expect(project.demo).toMatch(/^https:\/\//);
      expect(project.repo).toMatch(/^https:\/\/github\.com\/mohsenjahangir\//);
      expect(project.decisions.length).toBeGreaterThan(0);
      expect(project.highlights.length).toBeGreaterThan(0);
    }
  });
});
