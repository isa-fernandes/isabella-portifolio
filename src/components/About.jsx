import { Link } from "react-router-dom";
import { useLocale } from "../i18n/LocaleContext.jsx";

export default function About() {
  const { messages } = useLocale();

  return (
    <div className="about-copy">
      <h2 className="about-copy__title">{messages.about.title}</h2>
      <p className="about-copy__text">{messages.about.paragraph}</p>
      <Link to="/experiencia" className="button button--ghost">
        {messages.about.journeyAction}
      </Link>
    </div>
  );
}
