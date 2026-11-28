type ProjectLinkKind = "live" | "code" | "frontend" | "backend";

interface Project {
  id: "atlas" | "waldo";
  language: "TypeScript" | "JavaScript";
  license: string | null;
  technologies: readonly string[];
  links: readonly { kind: ProjectLinkKind; href: string }[];
}

const PROJECTS = [
  {
    id: "atlas",
    language: "TypeScript",
    license: "AGPL-3.0",
    technologies: [
      "React",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Docker",
      "Playwright",
    ],
    links: [
      { kind: "live", href: "https://atlasuniverziteta.com" },
      { kind: "code", href: "https://github.com/goran1010/atlas-univerziteta" },
    ],
  },
  {
    id: "waldo",
    language: "JavaScript",
    license: null,
    technologies: ["React", "Express", "Prisma", "JWT"],
    links: [
      {
        kind: "frontend",
        href: "https://github.com/goran1010/waldo-front-end",
      },
      { kind: "backend", href: "https://github.com/goran1010/waldo-back-end" },
    ],
  },
] as const satisfies readonly Project[];

export { PROJECTS };
export type { Project };
