import { Link } from "react-router-dom";
import brandLogo from "../assets/illustrations/isabella-flower-logo.png";
import ThemeToggle from "./ThemeToggle.jsx";
import LanguageSelector from "./LanguageSelector.jsx";
import { useLocale } from "../i18n/LocaleContext.jsx";

const NAV_ITEMS = [
  { to: "/", label: "home" },
  { to: "/#projetos", label: "projects" },
  { to: "/#sobre", label: "about" },
  { to: "/#contato", label: "contact" },
];

export default function Navbar() {
  const { messages } = useLocale();

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand">
          <img
            className="navbar__brand-mark"
            src={brandLogo}
            alt=""
            aria-hidden="true"
          />
          <span>Isabella Fernandes de Andrade</span>
        </Link>
        <nav className="navbar__links">
          {NAV_ITEMS.map((item) => (
            <Link key={item.label} to={item.to}>
              {messages.nav[item.label]}
            </Link>
          ))}
          <LanguageSelector />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
