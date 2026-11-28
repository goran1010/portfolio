import { useState } from "react";
import { useLanguage } from "../customHooks/useLanguage";
import { ExternalLink } from "./sharedComponents/ExternalLink";
import { InlineIcon } from "./sharedComponents/InlineIcon";
import { BookIcon } from "./sharedComponents/icons";

function Footer() {
  const { t } = useLanguage();
  const [year] = useState(() => new Date().getFullYear());

  return (
    <footer className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2 border-t border-(--border-color) p-4 text-sm text-(--text-muted) sm:px-6">
      <p>© {year} Goran Jović</p>
      <p>
        <ExternalLink href="https://github.com/goran1010/portfolio">
          <span className="sr-only">{t("footer.source")}:</span>{" "}
          <InlineIcon>
            <BookIcon />
          </InlineIcon>
          <span className="font-mono">goran1010/portfolio</span>
        </ExternalLink>
        <span aria-hidden="true"> · </span>
        {t("footer.license")}
      </p>
    </footer>
  );
}

export { Footer };
