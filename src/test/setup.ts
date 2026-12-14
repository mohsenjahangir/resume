import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom lacks IntersectionObserver and scrollTo, which the page uses.
class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
Object.defineProperty(window, "IntersectionObserver", { writable: true, value: MockIntersectionObserver });
window.scrollTo = () => {};

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});
