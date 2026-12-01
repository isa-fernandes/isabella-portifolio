import { Link } from "react-router-dom";
import { EXPERIENCE } from "../data/experience.js";
import { useLocale } from "../i18n/LocaleContext.jsx";

const DATE_LOCALES = {
  pt: "pt-BR",
  en: "en-US",
  ko: "ko-KR",
};

export default function ExperienciaPage() {
  const { locale, messages } = useLocale();
  const dateFormatter = new Intl.DateTimeFormat(DATE_LOCALES[locale], {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <section className="section">
      <Link to="/" className="back-link">
        ← {messages.experience.backLink}
      </Link>
      <h2 className="section__title">{messages.experience.title}</h2>
      <p className="section__lead">{messages.experience.lead}</p>

      <div className="timeline">
        {EXPERIENCE.map((item) => (
          <div className="timeline__item" key={item.id}>
            <div className="timeline__header">
              <h3>{messages.experience.items[item.id].role}</h3>
              <span className="timeline__period">
                {dateFormatter.format(new Date(`${item.start}-01T00:00:00Z`))} –{" "}
                {dateFormatter.format(new Date(`${item.end}-01T00:00:00Z`))}
              </span>
            </div>
            <p className="timeline__org">
              {item.org}
              {item.orgAlias &&
                ` (${messages.experience.currentlyKnownAs} ${item.orgAlias})`}
            </p>
            <p>{messages.experience.items[item.id].description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
