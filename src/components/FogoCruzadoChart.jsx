import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import recifeSummary from "../data/recifeSummary.json";
import { useTheme } from "../theme/ThemeContext.jsx";
import { useLocale } from "../i18n/LocaleContext.jsx";

// Chart colors follow the site palette per theme (recharts needs actual
// color values, not CSS variables, since it draws to SVG).
const CHART_COLORS = {
  light: {
    grid: "#d9aa8f",
    axis: "#765d62",
    bar: "#73344b",
    tooltipBg: "#fffdfb",
    tooltipBorder: "#bf9288",
    tooltipText: "#38232c",
  },
  dark: {
    grid: "#62444f",
    axis: "#d9aa8f",
    bar: "#f2c6ac",
    tooltipBg: "#3b2831",
    tooltipBorder: "#a67b7e",
    tooltipText: "#f8ede7",
  },
};

// Real (aggregated) data from the Fogo Cruzado public dataset — see
// fogo-cruzado/fetch_data.ipynb for the full exploratory analysis this
// summary was computed from. Only aggregate counts are embedded here,
// no individual case records.
const VIEWS = {
  por_dia_semana: {
    labelKey: "weekdays",
    categoryKey: "weekdays",
    data: recifeSummary.por_dia_semana,
  },
  top_bairros: {
    labelKey: "neighborhoods",
    data: recifeSummary.top_bairros,
  },
  principais_motivos: {
    labelKey: "reasons",
    categoryKey: "reasons",
    data: recifeSummary.principais_motivos,
  },
};

const NUMBER_LOCALES = {
  pt: "pt-BR",
  en: "en-US",
  ko: "ko-KR",
};

export default function FogoCruzadoChart() {
  const [view, setView] = useState("por_dia_semana");
  const { theme } = useTheme();
  const { locale, messages } = useLocale();
  const colors = CHART_COLORS[theme];
  const activeData = useMemo(
    () =>
      VIEWS[view].data.map((row) => {
        const categoryKey = VIEWS[view].categoryKey;
        if (!categoryKey) return row;

        const category = messages.chart.categories[categoryKey][row.categoria];
        if (!category) {
          throw new Error(
            `Missing ${locale} chart translation for ${row.categoria}`,
          );
        }

        return { ...row, categoria: category };
      }),
    [locale, messages.chart.categories, view],
  );
  const numberLocale = NUMBER_LOCALES[locale];
  const dateFormatter = new Intl.DateTimeFormat(numberLocale, {
    dateStyle: "medium",
    timeZone: "UTC",
  });
  const formatDate = (date) =>
    dateFormatter.format(new Date(`${date}T00:00:00Z`));
  const summary = messages.chart.summary
    .replace("{count}", recifeSummary.total_ocorrencias.toLocaleString(numberLocale))
    .replace("{start}", formatDate(recifeSummary.periodo.inicio))
    .replace("{end}", formatDate(recifeSummary.periodo.fim));

  return (
    <div className="chart-card">
      <div className="chart-card__header">
        <div>
          <p className="chart-card__eyebrow">{messages.chart.eyebrow}</p>
          <p className="chart-card__meta">{summary}</p>
        </div>
        <div
          className="chart-card__tabs"
          role="tablist"
          aria-label={messages.chart.tabListLabel}
        >
          {Object.entries(VIEWS).map(([key, { labelKey }]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={view === key}
              className={`chip ${view === key ? "chip--active" : ""}`}
              onClick={() => setView(key)}
            >
              {messages.chart[labelKey]}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={activeData}
          layout={view === "top_bairros" ? "vertical" : "horizontal"}
          margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
          {view === "top_bairros" ? (
            <>
              <XAxis type="number" stroke={colors.axis} />
              <YAxis
                type="category"
                dataKey="categoria"
                width={110}
                stroke={colors.axis}
                tick={{ fontSize: 12 }}
              />
            </>
          ) : (
            <>
              <XAxis
                dataKey="categoria"
                stroke={colors.axis}
                tick={{ fontSize: 12 }}
                interval={0}
                angle={view === "principais_motivos" ? -20 : 0}
                textAnchor={view === "principais_motivos" ? "end" : "middle"}
                height={view === "principais_motivos" ? 60 : 30}
              />
              <YAxis stroke={colors.axis} />
            </>
          )}
          <Tooltip
            cursor={{ fill: colors.bar, fillOpacity: 0.08 }}
            formatter={(value) => [
              Number(value).toLocaleString(numberLocale),
              messages.chart.occurrences,
            ]}
            contentStyle={{
              background: colors.tooltipBg,
              border: `1px solid ${colors.tooltipBorder}`,
              borderRadius: 8,
              color: colors.tooltipText,
            }}
          />
          <Bar
            dataKey="ocorrencias"
            name={messages.chart.occurrences}
            fill={colors.bar}
            radius={[6, 6, 6, 6]}
          />
        </BarChart>
      </ResponsiveContainer>

      <p className="chart-card__note">
        {messages.chart.sourceLabel}: {messages.chart.sourceName}.{" "}
        {messages.chart.sourceNote}
      </p>
    </div>
  );
}
