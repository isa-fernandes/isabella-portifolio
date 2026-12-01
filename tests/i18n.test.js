import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { DEFAULT_LOCALE, normalizeLocale } from "../src/i18n/locale.js";
import * as localeConfig from "../src/i18n/locale.js";
import { messages } from "../src/i18n/messages.js";
import { EXPERIENCE } from "../src/data/experience.js";
import { skillGroups } from "../src/data/skills.js";

const EXPERIENCE_IDS = [
  "computer-vision-developer",
  "rd-researcher",
  "undergraduate-research",
  "software-development-intern",
];
const EXPERIENCE_PERIODS = [
  { id: "computer-vision-developer", start: "2024-12", end: "2026-03" },
  { id: "rd-researcher", start: "2022-11", end: "2024-07" },
  { id: "undergraduate-research", start: "2021-09", end: "2022-06" },
  { id: "software-development-intern", start: "2018-09", end: "2020-09" },
];
const EXPERIENCE_ORGANIZATIONS = [
  { id: "computer-vision-developer", org: "Stepps", orgAlias: null },
  { id: "rd-researcher", org: "Fade-UFPE / CIn-Samsung", orgAlias: null },
  { id: "undergraduate-research", org: "UFRPE", orgAlias: null },
  { id: "software-development-intern", org: "Truewind", orgAlias: "Axians" },
];
const SKILL_GROUP_IDS = [
  "languages",
  "machine-learning",
  "data-engineering-bi",
  "model-evaluation",
];
const WEEKDAY_CATEGORIES = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
const REASON_CATEGORIES = [
  "Homicídio/Tentativa",
  "Tentativa/Roubo",
  "Ação policial",
  "Não identificado",
  "Briga",
  "Operação policial",
];
const EXPECTED_CHART_COUNTS = {
  weekdays: [554, 625, 580, 596, 285, 885, 638],
  neighborhoods: [161, 156, 156, 150, 145, 130, 128, 122, 114, 111],
  reasons: [3476, 248, 160, 116, 78, 20],
};
const recifeSummary = JSON.parse(
  readFileSync(new URL("../src/data/recifeSummary.json", import.meta.url), "utf8"),
);

function messageShape(value) {
  if (Array.isArray(value)) {
    return value.map(messageShape);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, messageShape(value[key])]),
    );
  }

  return typeof value;
}

function assertNonEmptyStrings(value, path = "messages") {
  if (typeof value === "string") {
    assert.ok(value.trim(), `${path} must not be empty`);
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      assertNonEmptyStrings(item, `${path}[${index}]`);
    });
    return;
  }

  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      assertNonEmptyStrings(item, `${path}.${key}`);
    }
  }
}

test("accepts each supported locale", () => {
  assert.equal(normalizeLocale("pt"), "pt");
  assert.equal(normalizeLocale("en"), "en");
  assert.equal(normalizeLocale("ko"), "ko");
});

test("keeps Korean supported without exposing it as a selectable locale", () => {
  assert.deepEqual(localeConfig.SUPPORTED_LOCALES, ["pt", "en", "ko"]);
  assert.deepEqual(localeConfig.SELECTABLE_LOCALES, ["pt", "en"]);
});

test("falls back to Portuguese for a missing or unsupported locale", () => {
  assert.equal(DEFAULT_LOCALE, "pt");
  assert.equal(normalizeLocale(undefined), "pt");
  assert.equal(normalizeLocale(null), "pt");
  assert.equal(normalizeLocale(""), "pt");
  assert.equal(normalizeLocale("fr"), "pt");
  assert.equal(normalizeLocale("EN"), "pt");
});

test("provides complete non-empty messages in every supported locale", () => {
  const portugueseShape = messageShape(messages.pt);

  assert.deepEqual(messageShape(messages.en), portugueseShape);
  assert.deepEqual(messageShape(messages.ko), portugueseShape);

  assertNonEmptyStrings(messages.pt, "messages.pt");
  assertNonEmptyStrings(messages.en, "messages.en");
  assertNonEmptyStrings(messages.ko, "messages.ko");
});

test("provides a localized accessible description for the hero tracking video", () => {
  for (const locale of ["pt", "en", "ko"]) {
    assert.ok(
      messages[locale].hero.visualAlt?.trim(),
      `messages.${locale}.hero.visualAlt should be meaningful`,
    );
  }
});

test("localizes every experience entry and skill item", () => {
  assert.deepEqual(
    EXPERIENCE.map((item) => item.id),
    EXPERIENCE_IDS,
  );
  assert.deepEqual(
    EXPERIENCE.map(({ id, start, end }) => ({ id, start, end })),
    EXPERIENCE_PERIODS,
  );
  assert.deepEqual(
    EXPERIENCE.map(({ id, org, orgAlias }) => ({
      id,
      org,
      orgAlias: orgAlias ?? null,
    })),
    EXPERIENCE_ORGANIZATIONS,
  );
  assert.deepEqual(
    skillGroups.map((group) => group.id),
    SKILL_GROUP_IDS,
  );

  for (const locale of ["pt", "en", "ko"]) {
    assert.ok(
      messages[locale].experience.currentlyKnownAs,
      `messages.${locale}.experience.currentlyKnownAs is required`,
    );
    const experienceItems = messages[locale].experience.items;
    assert.ok(experienceItems, `messages.${locale}.experience.items is required`);
    assert.deepEqual(Object.keys(experienceItems).sort(), [...EXPERIENCE_IDS].sort());
    for (const id of EXPERIENCE_IDS) {
      assert.deepEqual(
        Object.keys(experienceItems[id]).sort(),
        ["description", "role"],
        `messages.${locale}.experience.items.${id} must include role and description`,
      );
      assertNonEmptyStrings(experienceItems[id], `messages.${locale}.experience.items.${id}`);
    }

    const localizedGroups = messages[locale].skills.groups;
    assert.ok(localizedGroups, `messages.${locale}.skills.groups is required`);
    assert.deepEqual(Object.keys(localizedGroups).sort(), [...SKILL_GROUP_IDS].sort());
    for (const group of skillGroups) {
      assert.deepEqual(
        Object.keys(localizedGroups[group.id].items).sort(),
        [...group.items].sort(),
        `messages.${locale}.skills.groups.${group.id} must include every skill`,
      );
      assertNonEmptyStrings(
        localizedGroups[group.id],
        `messages.${locale}.skills.groups.${group.id}`,
      );
    }
  }
});

test("localizes chart categories while preserving the approved aggregate counts", () => {
  const expectedWeekdays = [...WEEKDAY_CATEGORIES].sort();
  const expectedReasons = [...REASON_CATEGORIES].sort();

  for (const locale of ["pt", "en", "ko"]) {
    const categories = messages[locale].chart.categories;
    assert.ok(categories, `messages.${locale}.chart.categories is required`);
    assert.deepEqual(Object.keys(categories.weekdays).sort(), expectedWeekdays);
    assert.deepEqual(Object.keys(categories.reasons).sort(), expectedReasons);
    assertNonEmptyStrings(categories, `messages.${locale}.chart.categories`);
  }

  assert.deepEqual(
    Object.fromEntries(
      Object.entries(messages).map(([locale, copy]) => [
        locale,
        copy.chart.categories.weekdays.Seg,
      ]),
    ),
    { pt: "Seg", en: "Mon", ko: "월" },
  );
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(messages).map(([locale, copy]) => [
        locale,
        copy.chart.categories.reasons["Homicídio/Tentativa"],
      ]),
    ),
    { pt: "Homicídio/Tentativa", en: "Homicide/Attempt", ko: "살인/살인미수" },
  );

  assert.equal(recifeSummary.total_ocorrencias, 4163);
  assert.deepEqual({
    weekdays: recifeSummary.por_dia_semana.map((row) => row.ocorrencias),
    neighborhoods: recifeSummary.top_bairros.map((row) => row.ocorrencias),
    reasons: recifeSummary.principais_motivos.map((row) => row.ocorrencias),
  }, EXPECTED_CHART_COUNTS);
  assert.deepEqual({
    weekdays: recifeSummary.por_dia_semana.map((row) => row.categoria),
    neighborhoods: recifeSummary.top_bairros.map((row) => row.categoria),
    reasons: recifeSummary.principais_motivos.map((row) => row.categoria),
  }, {
    weekdays: WEEKDAY_CATEGORIES,
    neighborhoods: [
      "Iputinga",
      "Várzea",
      "Nova Descoberta",
      "Ibura",
      "Dois Unidos",
      "Pina",
      "Cohab",
      "Afogados",
      "Boa Viagem",
      "Água Fria",
    ],
    reasons: REASON_CATEGORIES,
  });
});

test("provides localized metadata, chart copy, and theme labels without creator credits", () => {
  for (const locale of ["pt", "en", "ko"]) {
    const copy = messages[locale];
    assert.ok(copy.metadata, `messages.${locale}.metadata is required`);
    assertNonEmptyStrings(copy.metadata, `messages.${locale}.metadata`);

    for (const key of [
      "summary",
      "tabListLabel",
      "weekdays",
      "neighborhoods",
      "reasons",
      "occurrences",
      "sourceLabel",
      "sourceName",
      "sourceNote",
    ]) {
      assert.ok(copy.chart[key], `messages.${locale}.chart.${key} is required`);
    }
    for (const key of ["enableLight", "enableDark"]) {
      assert.ok(copy.theme[key], `messages.${locale}.theme.${key} is required`);
    }
    assert.equal(copy.footer, undefined, `messages.${locale}.footer should be omitted`);
    for (const key of ["title", "lead", "emailLabel"]) {
      assert.ok(copy.contact[key], `messages.${locale}.contact.${key} is required`);
    }
  }
});
