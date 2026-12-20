import { useLanguage } from "../customHooks/useLanguage";
import { Section } from "./Section";
import { ExternalLink } from "./sharedComponents/ExternalLink";

import type { ReactNode } from "react";

const mergedPullRequestsUrl =
  "https://github.com/search?q=org%3ATheOdinProject+author%3Agoran1010+is%3Apr+is%3Amerged&type=pullrequests";

function Milestone({
  id,
  title,
  label,
  date,
  isCurrent = false,
  children,
}: {
  id: string;
  title: string;
  label: string;
  date: ReactNode;
  isCurrent?: boolean;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <li className="group">
      <article
        aria-labelledby={headingId}
        className="grid grid-cols-[1.25rem_minmax(0,1fr)] grid-rows-[auto_auto_1fr] gap-x-3.5 md:grid-cols-[10rem_1.5rem_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-4"
      >
        <h3
          id={headingId}
          className="col-start-2 row-start-2 text-lg leading-7 font-semibold md:col-start-3 md:row-start-1"
        >
          {title}{" "}
          <span className="ml-1 inline-block rounded-full border border-(--accent-text)/30 bg-(--tag-bg) px-2 align-middle font-mono text-xs leading-5 font-medium text-(--tag-text)">
            {label}
          </span>
        </h3>
        <p className="col-start-2 row-start-1 pb-1 font-mono text-[0.8125rem] leading-5 text-(--text-muted) md:col-start-1 md:pb-0 md:text-right md:leading-7">
          {date}
        </p>
        <div
          aria-hidden="true"
          className="relative col-start-1 row-span-full md:col-start-2"
        >
          <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-(--accent-text)/40 group-first:top-2.5 group-last:bottom-auto group-last:h-2.5 md:group-first:top-3.5 md:group-last:h-3.5" />
          <span
            className={`absolute top-0.75 left-1/2 size-3.5 -translate-x-1/2 rounded-full border-2 border-(--accent-text) md:top-1.75 ${
              isCurrent
                ? "bg-(--accent-text) ring-4 ring-(--accent-text)/20"
                : "bg-(--surface-popover)"
            }`}
          />
        </div>
        <div className="col-start-2 row-start-3 flex flex-col gap-3 pt-2.5 pb-10 leading-7 group-last:pb-0 md:col-start-3 md:row-start-2">
          {children}
        </div>
      </article>
    </li>
  );
}

function Experience() {
  const { t } = useLanguage();

  return (
    <Section id="experience">
      <ol className="mt-2">
        <Milestone
          id="micro1"
          title="micro1"
          label={t("experience.micro1.label")}
          date={
            <>
              <time dateTime="2026-12">{t("experience.micro1.start")}</time> -{" "}
              {t("experience.present")}
            </>
          }
          isCurrent
        >
          <p className="font-medium">{t("experience.micro1.role")}</p>
          <p>{t("experience.micro1.description")}</p>
        </Milestone>
        <Milestone
          id="odin-maintainer"
          title="The Odin Project"
          label={t("experience.odin.maintainer.label")}
          date={
            <>
              <time dateTime="2026-05">
                {t("experience.odin.maintainer.start")}
              </time>{" "}
              - {t("experience.present")}
            </>
          }
          isCurrent
        >
          <ul className="list-disc space-y-2 pl-5">
            <li>{t("experience.odin.maintainer.review")}</li>
            <li>{t("experience.odin.maintainer.tooling")}</li>
          </ul>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            <ExternalLink href="https://github.com/TheOdinProject">
              GitHub
            </ExternalLink>
            <ExternalLink href={mergedPullRequestsUrl}>
              {t("experience.odin.mergedPullRequests")}
            </ExternalLink>
          </div>
        </Milestone>
        <Milestone
          id="metr"
          title="METR"
          label={t("experience.metr.label")}
          date={
            <>
              <time dateTime="2025-11">{t("experience.metr.start")}</time> -{" "}
              <time dateTime="2026-11">{t("experience.metr.end")}</time>
            </>
          }
        >
          <p className="font-medium">{t("experience.metr.study")}</p>
          <p>{t("experience.metr.description")}</p>
          <p className="text-sm font-medium">
            <ExternalLink href="https://metr.org/">metr.org</ExternalLink>
          </p>
        </Milestone>
        <Milestone
          id="odin-contributor"
          title="The Odin Project"
          label={t("experience.odin.contributor.label")}
          date={
            <time dateTime="2025">
              {t("experience.odin.contributor.start")}
            </time>
          }
        >
          <p>{t("experience.odin.contributor.curriculum")}</p>
        </Milestone>
      </ol>
    </Section>
  );
}

export { Experience };
