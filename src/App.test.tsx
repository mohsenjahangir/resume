import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { projects } from "./data/projects";
import { links } from "./data/profile";

describe("portfolio page", () => {
  it("presents the headline, key sections and primary calls to action", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Building thoughtful\s*digital experiences\./);
    for (const name of [/Where I've made\s*an impact\./, /Things I've\s*been building\./, /My frontend\s*toolkit\./, /Let's build\s*something useful\./]) {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: /Explore my work/ })).toHaveAttribute("href", "#work");
    expect(screen.getAllByRole("link", { name: /résumé/i })[0]).toHaveAttribute("href", links.cv);
  });

  it("serves an optimised, size-constrained portrait", () => {
    render(<App />);
    const portrait = screen.getByAltText("Portrait of Mohsen Jahangiri");
    expect(portrait).toHaveAttribute("src", expect.stringMatching(/\.webp$/));
    expect(portrait).toHaveAttribute("width", "460");
    expect(portrait).toHaveAttribute("height", "500");
  });

  it("lists every project with live demo and source links", () => {
    render(<App />);
    const cards = screen.getAllByRole("article").filter((el) => el.classList.contains("project-card"));
    expect(cards).toHaveLength(projects.length);
    for (const [index, project] of projects.entries()) {
      const card = within(cards[index]);
      expect(card.getByRole("link", { name: /Live demo/ })).toHaveAttribute("href", project.demo);
      expect(card.getByRole("link", { name: /Source code/ })).toHaveAttribute("href", project.repo);
    }
  });

  it("filters projects by framework and by search, with an empty state", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: /^Next\.js/ }));
    expect(screen.getAllByRole("heading", { level: 3, name: "VELORE" })).toHaveLength(1);
    expect(screen.queryByRole("heading", { level: 3, name: "GameBaz" })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: /^All/ }));
    await userEvent.type(screen.getByLabelText("Search projects or technologies"), "nothing-matches-this");
    expect(screen.getByText(/No projects match that search/)).toBeInTheDocument();
  });

  it("saves projects, persists them, and can show only saved ones", async () => {
    const { unmount } = render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "Save Meal Tracker" }));
    expect(screen.getByRole("button", { name: "Remove Meal Tracker" })).toHaveAttribute("aria-pressed", "true");
    expect(JSON.parse(window.localStorage.getItem("portfolio:saved-projects:v1") ?? "[]")).toEqual(["02"]);

    unmount();
    render(<App />);
    expect(screen.getByRole("button", { name: /Saved \(1\)/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Saved \(1\)/ }));
    expect(screen.getAllByRole("heading", { level: 3, name: "Meal Tracker" })).toHaveLength(1);
    expect(screen.queryByRole("heading", { level: 3, name: "VELORE" })).not.toBeInTheDocument();
  });

  it("opens a case study dialog and closes it with Escape", async () => {
    render(<App />);
    await userEvent.click(screen.getAllByRole("button", { name: /Case study/ })[0]);
    const dialog = screen.getByRole("dialog", { name: projects[0].name });
    expect(within(dialog).getByText("The challenge")).toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: /Open live project/ })).toHaveAttribute("href", projects[0].demo);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("toggles the quick navigation with Ctrl+K", async () => {
    render(<App />);
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(screen.getByRole("dialog", { name: "Quick navigation" })).toBeInTheDocument();
    await userEvent.keyboard("{Control>}k{/Control}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("copies the contact address and confirms it", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: /Copy email/ }));
    expect(writeText).toHaveBeenCalledWith(links.email);
    expect((await screen.findAllByText("Email copied!")).length).toBeGreaterThan(0);
  });

  it("falls back gracefully when a project screenshot cannot load", async () => {
    render(<App />);
    const image = screen.getByAltText("GameBaz website preview");
    image.dispatchEvent(new Event("error"));
    expect(await screen.findByRole("img", { name: "GameBaz preview unavailable" })).toBeInTheDocument();
  });
});
