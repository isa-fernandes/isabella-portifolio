import { useLocale } from "../i18n/LocaleContext.jsx";
import { SELECTABLE_LOCALES } from "../i18n/locale.js";

const LOCALE_OPTIONS = [
  { code: "pt", label: "PT", name: "Português" },
  { code: "en", label: "EN", name: "English" },
  { code: "ko", label: "KR", name: "한국어" },
].filter((option) => SELECTABLE_LOCALES.includes(option.code));

export default function LanguageSelector() {
  const { locale, setLocale, messages } = useLocale();

  return (
    <div
      className="language-switch"
      role="group"
      aria-label={messages.language.selectLabel}
    >
      {LOCALE_OPTIONS.map((option) => (
        <button
          key={option.code}
          type="button"
          className={`chip ${locale === option.code ? "chip--active" : ""}`}
          aria-pressed={locale === option.code}
          aria-label={option.name}
          onClick={() => setLocale(option.code)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
