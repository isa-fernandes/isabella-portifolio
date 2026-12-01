import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import * as projectCatalog from "../src/data/projects.js";
import { messages } from "../src/i18n/messages.js";
import { SUPPORTED_LOCALES } from "../src/i18n/locale.js";

const expectedProjectIds = [
  "korean-etl-llm",
  "fogo-cruzado-recife",
  "skincare-sentiment",
  "pedestrian-tracking-gnn",
  "action-recognition-wearables",
];
const expectedVisibleProjectIds = [
  "korean-etl-llm",
  "fogo-cruzado-recife",
  "pedestrian-tracking-gnn",
  "action-recognition-wearables",
];
const powerBiUrl =
  "https://app.powerbi.com/view?r=eyJrIjoiNWMxM2M2NTMtYzkwNy00NDZhLTk4ZGEtNDQ2Y2VhMmM2MjEyIiwidCI6IjUyNzU0MWI1LTFjNTktNDkzOS04YTc4LTk0ZjdkNGY5YzBjZCJ9&nocache=1";

test("features Recife and both approved research projects in order", () => {
  assert.deepEqual(projectCatalog.FEATURED_PROJECT_IDS, [
    "fogo-cruzado-recife",
    "pedestrian-tracking-gnn",
    "action-recognition-wearables",
  ]);

  const projectIds = projectCatalog.projects.map((project) => project.id);
  for (const id of expectedProjectIds) {
    assert.ok(projectIds.includes(id), `catalogue should include ${id}`);
  }
});

test("links the Recife project to its Power BI report and keeps confirmed references", () => {
  const projectById = Object.fromEntries(
    projectCatalog.projects.map((project) => [project.id, project]),
  );

  assert.ok(
    projectById["fogo-cruzado-recife"].links.some(
      ({ id, href }) => id === "dashboard" && href === powerBiUrl,
    ),
  );
  assert.equal("interactiveChart" in projectById["fogo-cruzado-recife"], false);
  assert.ok(
    projectById["korean-etl-llm"].links.some(
      (link) => link.href === "https://github.com/isa-fernandes/korean-etl-llm",
    ),
  );
  assert.deepEqual(
    projectById["pedestrian-tracking-gnn"]?.links.map(({ href }) => href),
    [
      "https://www.scitepress.org/PublishedPapers/2023/116747/116747.pdf",
      "https://drive.google.com/drive/folders/1yPbJ9UrzKJcvpgsaKJie2BLi57WCAo6U?usp=sharing",
    ],
  );
  assert.deepEqual(
    projectById["action-recognition-wearables"]?.links.map(({ href }) => href),
    ["https://www.mdpi.com/1424-8220/23/12/5756"],
  );
});

test("uses only the requested skills for the Recife project in every locale", () => {
  const project = projectCatalog.projects.find(
    (entry) => entry.id === "fogo-cruzado-recife",
  );
  const expectedSkills = {
    pt: ["Power BI", "Análise de Dados"],
    en: ["Power BI", "Data Analysis"],
    ko: ["Power BI", "데이터 분석"],
  };

  assert.deepEqual(project?.skills, expectedSkills.pt);
  for (const locale of SUPPORTED_LOCALES) {
    assert.deepEqual(
      messages[locale].projects.items["fogo-cruzado-recife"].skills,
      expectedSkills[locale],
    );
  }
});

test("defines the exact public catalogue and preserves the hidden sentiment project", () => {
  assert.deepEqual(projectCatalog.VISIBLE_PROJECT_IDS, expectedVisibleProjectIds);
  assert.ok(
    projectCatalog.projects.some((project) => project.id === "skincare-sentiment"),
    "the source record for the sentiment project should remain available",
  );
  assert.ok(!projectCatalog.VISIBLE_PROJECT_IDS.includes("skincare-sentiment"));
});

test("every catalogue entry references an existing local cover illustration", () => {
  for (const project of projectCatalog.projects) {
    assert.ok(project.image, `${project.id} should have a cover image`);

    const imageUrl = new URL(project.image);
    assert.equal(imageUrl.protocol, "file:", `${project.id} should use a local image`);
    assert.ok(existsSync(fileURLToPath(imageUrl)), `${project.id} image should exist`);
  }
});

test("visible non-pipeline projects use real local images and localized alternatives", () => {
  const projectById = Object.fromEntries(
    projectCatalog.projects.map((project) => [project.id, project]),
  );
  const imageProjectIds = [
    "fogo-cruzado-recife",
    "pedestrian-tracking-gnn",
    "action-recognition-wearables",
  ];

  for (const id of imageProjectIds) {
    const imageUrl = new URL(projectById[id].image);
    assert.match(
      imageUrl.pathname,
      /\.(png|jpe?g|webp)$/i,
      `${id} should use a local raster image`,
    );
    assert.ok(existsSync(fileURLToPath(imageUrl)), `${id} image should exist`);
  }

  const expectedTitles = {
    pt: "Projetos",
    en: "Projects",
    ko: "프로젝트",
  };
  const expectedImageLicenses = {
    "pedestrian-tracking-gnn": "CC BY-NC-ND 4.0",
    "action-recognition-wearables": "CC BY 4.0",
  };
  for (const [id, license] of Object.entries(expectedImageLicenses)) {
    assert.equal(projectById[id].imageAttribution?.license, license);
    assert.ok(projectById[id].imageAttribution?.sourceUrl);
    assert.ok(projectById[id].imageAttribution?.licenseUrl);
  }

  for (const locale of SUPPORTED_LOCALES) {
    const copy = messages[locale].projects;
    assert.equal(copy.allTitle, expectedTitles[locale]);
    assert.ok(copy.imageCreditLabel?.trim(), `${locale} should label image credits`);
    assert.ok(copy.items["fogo-cruzado-recife"].links.dashboard?.trim());

    for (const id of expectedVisibleProjectIds) {
      assert.ok(
        copy.items[id].imageAlt?.trim(),
        `${locale}.${id}.imageAlt should be meaningful`,
      );
    }
  }
});

test("every locale has non-empty copy and link labels for each project", () => {
  const projectIds = projectCatalog.projects.map((project) => project.id).sort();

  for (const locale of SUPPORTED_LOCALES) {
    const items = messages[locale].projects.items;
    assert.ok(items, `${locale} should define project messages`);
    if (!items) continue;

    assert.deepEqual(Object.keys(items).sort(), projectIds);

    for (const id of projectIds) {
      const content = items[id];
      for (const key of ["title", "category", "summary"]) {
        assert.ok(content[key]?.trim(), `${locale}.${id}.${key} should not be empty`);
      }

      assert.ok(content.skills.length > 0, `${locale}.${id} should list skills`);
      assert.ok(content.links, `${locale}.${id} should define link labels`);
      assert.deepEqual(
        Object.keys(content.links).sort(),
        projectCatalog.projects
          .find((project) => project.id === id)
          .links.map((link) => link.id)
          .sort(),
      );
      for (const label of Object.values(content.links)) {
        assert.ok(label.trim(), `${locale}.${id} link labels should not be empty`);
      }
    }
  }
});
