import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import ProfileHighlights from "../components/ProfileHighlights.jsx";
import ResearchInterests from "../components/ResearchInterests.jsx";
import SelectedProjects from "../components/SelectedProjects.jsx";
import Skills from "../components/Skills.jsx";
import botanicalTree from "../assets/illustrations/botanical-tree.svg";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProfileHighlights />
      <SelectedProjects />
      <Skills />
      <section id="sobre" className="section about-research">
        <div className="about-research__content">
          <About />
          <ResearchInterests />
        </div>
        <img
          className="about-research__tree"
          src={botanicalTree}
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
      </section>
    </>
  );
}
