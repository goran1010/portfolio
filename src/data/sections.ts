const SECTION_IDS = [
  "contact",
  "about",
  "experience",
  "projects",
  "skills",
] as const;

type SectionId = (typeof SECTION_IDS)[number];

export { SECTION_IDS };
export type { SectionId };
