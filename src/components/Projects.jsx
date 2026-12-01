import { projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";
import { useLocale } from "../i18n/LocaleContext.jsx";

export default function Projects() {
  const { messages } = useLocale();

  return (
    <section id="projetos" className="section">
      <h2 className="section__title">{messages.projects.featuredTitle}</h2>
      <p className="section__lead">{messages.projects.lead}</p>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            project={project}
            content={messages.projects.items[project.id]}
            key={project.id}
          />
        ))}
      </div>
    </section>
  );
}
