import { useLanguage } from "../customHooks/useLanguage";
import { ExternalLink } from "./sharedComponents/ExternalLink";
import { InlineIcon } from "./sharedComponents/InlineIcon";
import { BookIcon, GlobeIcon } from "./sharedComponents/icons";

import type { Project } from "../data/projects";

const LANGUAGE_DOT_CLASSES = {
  TypeScript: "bg-[#3178c6]",
  JavaScript: "bg-[#f1e05a]",
} as const satisfies Record<Project["language"], string>;

function repositoryName(href: string) {
  return new URL(href).pathname.slice(1);
}

function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const headingId = `${project.id}-project-heading`;

  return (
    <article
      aria-labelledby={headingId}
      className="flex flex-col gap-4 rounded-xl border border-(--border-color) bg-(--surface-1) p-5 shadow-(--card-shadow-soft)"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h3
          id={headingId}
          className="flex items-center gap-2 text-xl font-semibold"
        >
          <span className="text-(--text-muted)">
            <BookIcon />
          </span>
          {t(`projects.${project.id}.name`)}
        </h3>
        <p className="text-[0.8125rem] text-(--text-muted)">
          <span
            aria-hidden="true"
            className={`mr-1 inline-block size-2.5 rounded-full align-middle ${LANGUAGE_DOT_CLASSES[project.language]}`}
          />
          <span className="sr-only">{t("projects.language")}:</span>{" "}
          {project.language}
        </p>
      </div>
      <p className="leading-7 text-(--text-muted)">
        {t(`projects.${project.id}.description`)}
      </p>
      <ul
        aria-label={t("projects.technologies")}
        className="flex flex-wrap gap-2"
      >
        {project.technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-full bg-(--tag-bg) px-2.5 py-0.5 font-mono text-xs text-(--tag-text)"
          >
            {technology}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-(--border-color) pt-3.5 text-[0.8125rem] font-medium">
        {project.links.map(({ kind, href }) => (
          <ExternalLink key={kind} href={href}>
            {kind === "live" ? (
              <>
                <InlineIcon>
                  <GlobeIcon />
                </InlineIcon>
                {t(`projects.links.${kind}`)}
              </>
            ) : (
              <>
                <span className="sr-only">{t(`projects.links.${kind}`)}:</span>{" "}
                <InlineIcon>
                  <BookIcon />
                </InlineIcon>
                <span className="font-mono font-normal">
                  {repositoryName(href)}
                </span>
              </>
            )}
          </ExternalLink>
        ))}
        {project.license !== null && (
          <p className="font-normal text-(--text-muted)">
            <span className="sr-only">{t("projects.license")}:</span>{" "}
            {project.license}
          </p>
        )}
      </div>
    </article>
  );
}

export { ProjectCard };
