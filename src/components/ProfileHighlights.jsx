import { useLocale } from "../i18n/LocaleContext.jsx";

const HIGHLIGHTS = [
  {
    key: "degree",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z" />
        <path d="M6.5 11.1v5.1c3.1 2.3 7.9 2.3 11 0v-5.1M21.5 9v6" />
      </svg>
    ),
  },
  {
    key: "interests",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    ),
  },
  {
    key: "location",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M19 10.1c0 5-7 11.1-7 11.1S5 15.1 5 10.1a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.3" />
      </svg>
    ),
  },
];

export default function ProfileHighlights() {
  const { messages } = useLocale();

  return (
    <ul className="profile-highlights">
      {HIGHLIGHTS.map(({ key, icon }) => (
        <li className="profile-highlights__item" key={key}>
          <span className="profile-highlights__icon">{icon}</span>
          <span>{messages.profile[key]}</span>
        </li>
      ))}
    </ul>
  );
}
