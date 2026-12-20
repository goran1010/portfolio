import { screen, within } from "@testing-library/react";
import { OpenSource } from "../../../src/components/OpenSource";
import { renderWithProviders } from "../../utils/renderWithProviders";

describe("OpenSource", () => {
  test.each([
    {
      language: "en",
      heading: "Open source & research",
      metrName: "METR research",
      maintainerDate: "May 2026 - present",
      metrDate: "Nov 2025 - Nov 2026",
    },
    {
      language: "sr",
      heading: "Open-source i istraživanje",
      metrName: "METR istraživanje",
      maintainerDate: "05/2026 - danas",
      metrDate: "11/2025 - 11/2026",
    },
  ])(
    "renders the timeline newest first in $language",
    ({ language, heading, metrName, maintainerDate, metrDate }) => {
      localStorage.setItem("language", language);

      renderWithProviders(<OpenSource />);

      const section = screen.getByRole("region", { name: heading });
      const maintainerName = "The Odin Project maintainer";
      const contributorName = "The Odin Project contributor";

      expect(
        within(section)
          .getAllByRole("heading", { level: 3 })
          .map((milestone) => milestone.textContent),
      ).toEqual([maintainerName, metrName, contributorName]);

      const maintainer = within(section).getByRole("article", {
        name: maintainerName,
      });
      const metr = within(section).getByRole("article", { name: metrName });
      const contributor = within(section).getByRole("article", {
        name: contributorName,
      });

      expect(maintainer).toHaveTextContent(maintainerDate);
      expect(maintainer).toHaveTextContent("ESLint");
      expect(metr).toHaveTextContent(metrDate);
      expect(metr).toHaveTextContent("200+");
      expect(contributor).toHaveTextContent("2025");
      expect(contributor).toHaveTextContent("Full Stack JavaScript");
    },
  );

  test("gives every date a machine-readable time", () => {
    localStorage.setItem("language", "en");

    renderWithProviders(<OpenSource />);

    expect(screen.getByText("May 2026")).toHaveAttribute("datetime", "2026-05");
    expect(screen.getByText("Nov 2025")).toHaveAttribute("datetime", "2025-11");
    expect(screen.getByText("Nov 2026")).toHaveAttribute("datetime", "2026-11");
    expect(screen.getByText("2025")).toHaveAttribute("datetime", "2025");
  });

  test("filters the public GitHub search to merged PRs by the right author and organization", () => {
    localStorage.setItem("language", "en");

    renderWithProviders(<OpenSource />);

    const link = screen.getByRole("link", { name: /^Merged pull requests / });
    const url = new URL(link.getAttribute("href") ?? "");

    expect(url.origin).toBe("https://github.com");
    expect(url.pathname).toBe("/search");
    expect(url.searchParams.get("type")).toBe("pullrequests");
    expect(url.searchParams.get("q")?.split(" ")).toEqual(
      expect.arrayContaining([
        "org:TheOdinProject",
        "author:goran1010",
        "is:pr",
        "is:merged",
      ]),
    );
  });

  test("links to the organizations' public pages", () => {
    localStorage.setItem("language", "en");

    renderWithProviders(<OpenSource />);

    const odin = screen.getByRole("article", {
      name: "The Odin Project maintainer",
    });
    const metr = screen.getByRole("article", { name: "METR research" });

    expect(
      within(odin).getByRole("link", { name: /^GitHub / }),
    ).toHaveAttribute("href", "https://github.com/TheOdinProject");
    expect(
      within(metr).getByRole("link", { name: /^metr\.org / }),
    ).toHaveAttribute("href", "https://metr.org/");
  });
});
