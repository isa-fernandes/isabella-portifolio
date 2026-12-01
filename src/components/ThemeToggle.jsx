import { useTheme } from "../theme/ThemeContext.jsx";
import { useLocale } from "../i18n/LocaleContext.jsx";

function SunIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <line x1="12" y1="2.5" x2="12" y2="5" />
        <line x1="12" y1="19" x2="12" y2="21.5" />
        <line x1="2.5" y1="12" x2="5" y2="12" />
        <line x1="19" y1="12" x2="21.5" y2="12" />
        <line x1="4.9" y1="4.9" x2="6.6" y2="6.6" />
        <line x1="17.4" y1="17.4" x2="19.1" y2="19.1" />
        <line x1="4.9" y1="19.1" x2="6.6" y2="17.4" />
        <line x1="17.4" y1="6.6" x2="19.1" y2="4.9" />
      </g>
    </svg>
  );
}

function MoonIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20 14.2A8.5 8.5 0 1 1 9.8 4a6.8 6.8 0 0 0 10.2 10.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { messages } = useLocale();
  const isDark = theme === "dark";

  return (
    <div className="theme-switch">
      <SunIcon
        className={`theme-switch__icon ${!isDark ? "theme-switch__icon--active" : ""}`}
      />
      <button
        type="button"
        className="theme-switch__track"
        role="switch"
        aria-checked={isDark}
        aria-label={
          isDark ? messages.theme.enableLight : messages.theme.enableDark
        }
        onClick={toggleTheme}
      >
        <span className="theme-switch__thumb" />
      </button>
      <MoonIcon
        className={`theme-switch__icon ${isDark ? "theme-switch__icon--active" : ""}`}
      />
    </div>
  );
}
