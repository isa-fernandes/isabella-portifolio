import { Link } from "react-router-dom";
import { FEATURED_PROJECT_IDS, projects } from "../data/projects.js";
import { useLocale } from "../i18n/LocaleContext.jsx";
import ProjectCard from "./ProjectCard.jsx";

const featuredProjects = FEATURED_PROJECT_IDS.map((id) => {
  const project = projects.find((entry) => entry.id === id);
  if (!project) {
    throw new Error(`Featured project "${id}" is missing from the catalogue.`);
  }
  return project;
});

export default function SelectedProjects() {
  const { messages } = useLocale();

  return (
    <section
      id="projetos"
      className="section selected-projects"
      aria-labelledby="selected-projects-title"
    >
      <h2 id="selected-projects-title" className="section__title">
        {messages.projects.featuredTitle}
      </h2>
      <p className="section__lead">{messages.projects.lead}</p>

      <div className="projects-grid projects-grid--featured">
        {featuredProjects.map((project) => (
          <ProjectCard
            project={project}
            content={messages.projects.items[project.id]}
            primaryActions
            key={project.id}
          />
        ))}
      </div>

      <Link className="button button--primary selected-projects__all" to="/projetos">
        {messages.projects.viewAll}
      </Link>
    </section>
  );
}
