import { useLocale } from "../i18n/LocaleContext.jsx";

const EMAIL = "isfa345@gmail.com";

export default function Contact() {
  const { messages } = useLocale();

  return (
    <section id="contato" className="footer-contact">
      <div className="footer-contact__copy">
        <h2 className="section__title">{messages.contact.title}</h2>
        <p className="section__lead">{messages.contact.lead}</p>
      </div>
      <div className="contact__links">
        <a
          className="button button--primary"
          href={`mailto:${EMAIL}`}
          aria-label={`${messages.contact.emailLabel}: ${EMAIL}`}
        >
          {EMAIL}
        </a>
        <a
          className="button button--ghost"
          href="https://linkedin.com/in/isa-fernandes"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          className="button button--ghost"
          href="https://github.com/isa-fernandes"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
