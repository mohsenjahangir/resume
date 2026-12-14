import { useCallback, useEffect, useState } from "react";
import About from "./components/About";
import CaseStudyDialog from "./components/CaseStudyDialog";
import CommandPalette from "./components/CommandPalette";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProjectsSection from "./components/ProjectsSection";
import Skills from "./components/Skills";
import type { Project } from "./data/projects";
import { links, sectionIds } from "./data/profile";
import { useActiveSection } from "./hooks/useActiveSection";
import { useCopyEmail } from "./hooks/useCopyEmail";
import { useScrollProgress } from "./hooks/useScrollProgress";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds, "home");
  const scrollProgress = useScrollProgress();
  const { copied, copy } = useCopyEmail(links.email);

  const closeCaseStudy = useCallback(() => setSelectedProject(null), []);
  const closeCommand = useCallback(() => setCommandOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="reading-progress" aria-hidden="true" style={{ width: scrollProgress + "%" }} />
      <Header activeSection={activeSection} onOpenCommand={() => setCommandOpen(true)} />
      <main id="main-content">
        <Hero copied={copied} onCopyEmail={() => void copy()} />
        <About />
        <Experience />
        <ProjectsSection onOpenCaseStudy={setSelectedProject} />
        <Skills />
        <Education />
        <Contact copied={copied} onCopyEmail={() => void copy()} />
      </main>
      <Footer />
      {selectedProject && <CaseStudyDialog project={selectedProject} onClose={closeCaseStudy} />}
      {commandOpen && <CommandPalette onClose={closeCommand} />}
    </div>
  );
}
