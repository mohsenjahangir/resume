export const SITE_URL = "https://resume-beryl-mu-26.vercel.app";

export const links = {
  github: "https://github.com/mohsenjahangir",
  linkedin: "https://www.linkedin.com/in/mohsenjahangir/",
  email: "jahangirimohsen10@gmail.com",
  phone: "+989364358506",
  phoneDisplay: "+98 936 435 8506",
  cv: "/Mohsen-Jahangiri-CV.pdf",
} as const;

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Selected work" },
  { id: "skills", label: "Skills" },
] as const;

export const sectionIds = ["home", "about", "experience", "work", "skills", "contact"] as const;

export type CommandItem = { label: string; detail: string; href: string; external?: boolean };

export const commandItems: CommandItem[] = [
  { label: "Selected work", detail: "Explore projects", href: "#work" },
  { label: "Experience", detail: "Professional background", href: "#experience" },
  { label: "Technical skills", detail: "Frontend toolkit", href: "#skills" },
  { label: "Contact", detail: "Start a conversation", href: "#contact" },
  { label: "Download résumé", detail: "PDF document", href: links.cv, external: true },
  { label: "GitHub", detail: "Source code and repositories", href: links.github, external: true },
  { label: "LinkedIn", detail: "Professional profile", href: links.linkedin, external: true },
];
