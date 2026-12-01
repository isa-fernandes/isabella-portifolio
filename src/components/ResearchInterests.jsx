import { useLocale } from "../i18n/LocaleContext.jsx";

const INTERESTS = [
  {
    key: "computerVision",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    ),
  },
  {
    key: "machineLearning",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 5v14m0-7h12M18 5v14" />
        <circle cx="6" cy="5" r="2" />
        <circle cx="6" cy="19" r="2" />
        <circle cx="18" cy="5" r="2" />
        <circle cx="18" cy="19" r="2" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    key: "edgeAI",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="1" />
        <path d="M9 2.5v3m6-3v3M9 18.5v3m6-3v3M2.5 9h3m-3 6h3m13-6h3m-3 6h3M10 10h4v4h-4z" />
      </svg>
    ),
  },
  {
    key: "dataScience",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 19V5m0 14h16" />
        <path d="m7 15 4-4 3 2 5-6" />
        <circle cx="7" cy="15" r="1" />
        <circle cx="11" cy="11" r="1" />
        <circle cx="14" cy="13" r="1" />
        <circle cx="19" cy="7" r="1" />
      </svg>
    ),
  },
  {
    key: "deepLearning",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m5 6 7 6-7 6m7-12 7 6-7 6" />
        <circle cx="5" cy="6" r="1.5" />
        <circle cx="5" cy="18" r="1.5" />
        <circle cx="12" cy="6" r="1.5" />
        <circle cx="12" cy="18" r="1.5" />
        <circle cx="19" cy="12" r="1.5" />
      </svg>
    ),
  },
  {
    key: "realWorldApplications",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
        <path d="m9 9 2 2 4-4" />
      </svg>
    ),
  },
];

export default function ResearchInterests() {
  const { messages } = useLocale();

  return (
    <div className="research-interests">
      <h2 className="research-interests__title">{messages.research.title}</h2>
      <ul className="research-interests__list">
        {INTERESTS.map(({ key, icon }) => (
          <li className="research-interests__item" key={key}>
            <span className="research-interests__icon">{icon}</span>
            <span>{messages.research[key]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
