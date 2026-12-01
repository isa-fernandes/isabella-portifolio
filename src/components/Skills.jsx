import { skillGroups } from "../data/skills.js";
import { useLocale } from "../i18n/LocaleContext.jsx";

export default function Skills() {
  const { messages } = useLocale();

  return (
    <section id="habilidades" className="section">
      <h2 className="section__title">{messages.skills.title}</h2>
      <p className="section__lead">{messages.skills.lead}</p>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skills-card" key={group.id}>
            <h3>{messages.skills.groups[group.id].title}</h3>
            <ul className="tag-list">
              {group.items.map((itemId) => (
                <li className="tag" key={itemId}>
                  {messages.skills.groups[group.id].items[itemId]}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
