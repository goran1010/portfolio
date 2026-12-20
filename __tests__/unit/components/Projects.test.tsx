import { screen, within } from "@testing-library/react";
import { Projects } from "../../../src/components/Projects";
import { renderWithProviders } from "../../utils/renderWithProviders";

describe("Projects", () => {
  test.each([
    {
      language: "en",
      heading: "Projects",
      technologies: "Technologies",
      description: "An open-source directory",
      more: /^More on GitHub /,
    },
    {
      language: "sr",
      heading: "Projekti",
      technologies: "Tehnologije",
      description: "Open-source portal",
      more: /^Više na GitHubu /,
    },
  ])(
    "renders project descriptions and controls in $language",
    ({ language, heading, technologies, description, more }) => {
      localStorage.setItem("language", language);

      renderWithProviders(<Projects />);

      const section = screen.getByRole("region", { name: heading });
      const atlas = within(section).getByRole("article", {
        name: "Atlas Univerziteta",
      });

      expect(
        within(section)
          .getAllByRole("heading", { level: 3 })
          .map((project) => project.textContent),
      ).toEqual(["Atlas Univerziteta", "CVGuider", "Open Source Waypoint"]);
      expect(atlas).toHaveTextContent(description);
      expect(
        within(atlas).getByRole("list", { name: technologies }),
      ).toHaveTextContent("PostgreSQL");
      expect(within(section).getByRole("link", { name: more })).toHaveAttribute(
        "href",
        "https://github.com/goran1010",
      );
    },
  );

  test.each([
    {
      name: "Atlas Univerziteta",
      live: "https://atlasuniverziteta.com",
      repository: "goran1010/atlas-univerziteta",
    },
    {
      name: "CVGuider",
      live: "https://cv-guider.goranjovic.dev",
      repository: "goran1010/cv-guider",
    },
  ])(
    "links $name to its live app and source repository",
    ({ name, live, repository }) => {
      localStorage.setItem("language", "en");

      renderWithProviders(<Projects />);

      const project = screen.getByRole("article", { name });
      expect(
        within(project).getByRole("link", { name: /^Live app / }),
      ).toHaveAttribute("href", live);
      expect(
        within(project).getByRole("link", {
          name: new RegExp(`^Code: ${repository} `),
        }),
      ).toHaveAttribute("href", `https://github.com/${repository}`);
    },
  );

  test("links Open Source Waypoint only to its source repository", () => {
    localStorage.setItem("language", "en");

    renderWithProviders(<Projects />);

    const waypoint = screen.getByRole("article", {
      name: "Open Source Waypoint",
    });
    expect(within(waypoint).getAllByRole("link")).toHaveLength(1);
    expect(
      within(waypoint).getByRole("link", {
        name: /^Code: goran1010\/open-source-waypoint /,
      }),
    ).toHaveAttribute(
      "href",
      "https://github.com/goran1010/open-source-waypoint",
    );
  });

  test.each([
    {
      language: "en",
      repositoryLanguage: "Language: TypeScript",
      license: "License: AGPL-3.0",
    },
    {
      language: "sr",
      repositoryLanguage: "Programski jezik: TypeScript",
      license: "Licenca: AGPL-3.0",
    },
  ])(
    "labels each repository's language and license in $language",
    ({ language, repositoryLanguage, license }) => {
      localStorage.setItem("language", language);

      renderWithProviders(<Projects />);

      for (const project of screen.getAllByRole("article")) {
        expect(project).toHaveTextContent(repositoryLanguage);
        expect(project).toHaveTextContent(license);
      }
    },
  );
});
