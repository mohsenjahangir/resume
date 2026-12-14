import { useEffect, useState } from "react";
import { links, navItems } from "../data/profile";
import { ArrowUpRight } from "./Icons";

export default function Header({ activeSection, onOpenCommand }: { activeSection: string; onOpenCommand: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Mohsen Jahangiri home">
        <span className="brand-mark">M.</span>
        <span>MOHSEN JAHANGIRI</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map(({ id, label }) => (
          <a className={activeSection === id ? "active" : ""} aria-current={activeSection === id ? "true" : undefined} href={"#" + id} key={id}>
            {label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <button type="button" className="command-trigger" onClick={onOpenCommand} aria-label="Open quick navigation" aria-haspopup="dialog">
          <span>⌘ K</span>
        </button>
        <a className="header-cta" href="#contact">
          Let&apos;s talk <ArrowUpRight />
        </a>
        <button
          type="button"
          className={"menu-toggle " + (menuOpen ? "is-open" : "")}
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
        </button>
      </div>
      {menuOpen && (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          {navItems.map(({ id, label }) => (
            <a href={"#" + id} key={id} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a href={links.cv} target="_blank" rel="noreferrer" onClick={closeMenu}>
            View résumé ↗
          </a>
        </nav>
      )}
    </header>
  );
}
