import ProjectCard from "../components/ProjectCard.jsx";
import { projects, VISIBLE_PROJECT_IDS } from "../data/projects.js";
import { useLocale } from "../i18n/LocaleContext.jsx";

export default function ProjectsPage() {
  const { messages } = useLocale();
  const visibleProjects = projects.filter((project) =>
    VISIBLE_PROJECT_IDS.includes(project.id),
  );

  return (
    <div className="projects-page">
      <section className="section projects-page__intro">
        <h1 className="section__title">{messages.projects.allTitle}</h1>
        <p className="section__lead">{messages.projects.lead}</p>
      </section>

      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            content={messages.projects.items[project.id]}
          />
        ))}
      </div>
    </div>
  );
}
