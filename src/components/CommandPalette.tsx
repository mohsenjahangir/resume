import { useRef } from "react";
import { commandItems } from "../data/profile";
import { useModalBehavior } from "../hooks/useModalBehavior";
import { ArrowUpRight } from "./Icons";

export default function CommandPalette({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLElement>(null);
  useModalBehavior(ref, true, onClose);
  return (
    <div
      className="overlay command-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section ref={ref} tabIndex={-1} className="command-panel" role="dialog" aria-modal="true" aria-label="Quick navigation">
        <div className="command-heading">
          <span>QUICK NAVIGATION</span>
          <button type="button" onClick={onClose} aria-label="Close quick navigation">
            ESC
          </button>
        </div>
        {commandItems.map((item) => (
          <a key={item.label} href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined} onClick={onClose}>
            <span>{item.label}</span>
            <small>{item.detail}</small>
            <ArrowUpRight />
          </a>
        ))}
        <p>
          Press <kbd>Ctrl</kbd> + <kbd>K</kbd> or <kbd>⌘</kbd> + <kbd>K</kbd> to open this menu.
        </p>
      </section>
    </div>
  );
}
