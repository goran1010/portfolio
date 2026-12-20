import { screen, within } from "@testing-library/react";
import { Experience } from "../../../src/components/Experience";
import { renderWithProviders } from "../../utils/renderWithProviders";

describe("Experience", () => {
  test.each([
    {
      language: "en",
      heading: "Experience",
      micro1Name: "micro1 contract",
      micro1Date: "Dec 2026 - present",
      micro1Role: "Software Engineering Expert",
      metrName: "METR research",
      maintainerDate: "May 2026 - present",
      metrDate: "Nov 2025 - Oct 2026",
    },
    {
      language: "sr",
      heading: "Iskustvo",
      micro1Name: "micro1 ugovorni angažman",
      micro1Date: "12/2026 - danas",
      micro1Role: "Stručni saradnik za razvoj softvera",
      metrName: "METR istraživanje",
      maintainerDate: "05/2026 - danas",
      metrDate: "11/2025 - 10/2026",
    },
  ])(
    "renders the timeline newest first in $language",
    ({
      language,
      heading,
      micro1Name,
      micro1Date,
      micro1Role,
      metrName,
      maintainerDate,
      metrDate,
    }) => {
      localStorage.setItem("language", language);

      renderWithProviders(<Experience />);

      const section = screen.getByRole("region", { name: heading });
      const maintainerName = "The Odin Project maintainer";
      const contributorName = "The Odin Project contributor";

      expect(
        within(section)
          .getAllByRole("heading", { level: 3 })
          .map((milestone) => milestone.textContent),
      ).toEqual([micro1Name, maintainerName, metrName, contributorName]);

      const micro1 = within(section).getByRole("article", { name: micro1Name });
      expect(micro1).toHaveTextContent(micro1Date);
      expect(micro1).toHaveTextContent(micro1Role);

      const maintainer = within(section).getByRole("article", {
        name: maintainerName,
      });
      const metr = within(section).getByRole("article", { name: metrName });
      const contributor = within(section).getByRole("article", {
        name: contributorName,
      });

      expect(maintainer).toHaveTextContent(maintainerDate);
      expect(maintainer).toHaveTextContent("Discord");
      expect(metr).toHaveTextContent(metrDate);
      expect(metr).toHaveTextContent("200+");
      expect(contributor).toHaveTextContent("2025");
      expect(contributor).toHaveTextContent("Full Stack JavaScript");
    },
  );

  test("gives every date a machine-readable time", () => {
    localStorage.setItem("language", "en");

    renderWithProviders(<Experience />);

    expect(screen.getByText("Dec 2026")).toHaveAttribute("datetime", "2026-12");
    expect(screen.getByText("May 2026")).toHaveAttribute("datetime", "2026-05");
    expect(screen.getByText("Nov 2025")).toHaveAttribute("datetime", "2025-11");
    expect(screen.getByText("Oct 2026")).toHaveAttribute("datetime", "2026-10");
    expect(screen.getByText("2025")).toHaveAttribute("datetime", "2025");
  });

  test("filters the public GitHub search to merged PRs by the right author and organization", () => {
    localStorage.setItem("language", "en");

    renderWithProviders(<Experience />);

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

    renderWithProviders(<Experience />);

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
