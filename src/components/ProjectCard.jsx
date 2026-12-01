import { ExternalLink } from "lucide-react";
import { useLocale } from "../i18n/LocaleContext.jsx";

export default function ProjectCard({ project, content, primaryActions = false }) {
  const { messages } = useLocale();

  return (
    <article className="project-card">
      <img
        className={`project-card__image${
          project.imageFit === "contain" ? " project-card__image--contain" : ""
        }`}
        src={project.image}
        alt={content.imageAlt}
        loading="lazy"
      />
      {project.imageAttribution && (
        <p className="project-card__image-credit">
          {messages.projects.imageCreditLabel}{" "}
          <a
            href={project.imageAttribution.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.imageAttribution.credit}
          </a>
          {" · "}
          <a
            href={project.imageAttribution.licenseUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.imageAttribution.license}
          </a>
        </p>
      )}
      <div className="project-card__header">
        <div>
          <p className="project-card__category">{content.category}</p>
          <h3>{content.title}</h3>
        </div>
      </div>

      <p className="project-card__summary">{content.summary}</p>

      <ul className="tag-list tag-list--compact">
        {content.skills.map((skill) => (
          <li className="tag tag--outline" key={skill}>
            {skill}
          </li>
        ))}
      </ul>

      {project.links.length > 0 && (
        <div className="project-card__links">
          {project.links.map((link) => (
            <a
              key={link.id}
              className={`button ${
                primaryActions ? "button--primary" : "button--ghost"
              }`}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content.links[link.id]}
              <ExternalLink
                className="project-card__link-icon"
                size={16}
                aria-hidden="true"
                focusable="false"
              />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
