type ProjectLinkKind = "live" | "code";

interface Project {
  id: "atlas" | "cvGuider" | "waypoint";
  language: "TypeScript";
  license: string;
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
    id: "cvGuider",
    language: "TypeScript",
    license: "AGPL-3.0",
    technologies: [
      "React",
      "TypeScript",
      "Express",
      "Zod",
      "Docker",
      "Playwright",
    ],
    links: [
      { kind: "live", href: "https://cv-guider.goranjovic.dev" },
      { kind: "code", href: "https://github.com/goran1010/cv-guider" },
    ],
  },
  {
    id: "waypoint",
    language: "TypeScript",
    license: "AGPL-3.0",
    technologies: ["React", "TypeScript", "Express", "Zod", "Tailwind CSS"],
    links: [
      {
        kind: "code",
        href: "https://github.com/goran1010/open-source-waypoint",
      },
    ],
  },
] as const satisfies readonly Project[];

export { PROJECTS };
export type { Project };
