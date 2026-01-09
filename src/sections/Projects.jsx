import Section from "../components/Section";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <Section id="projets">
      <h2>Projets & Éxpériences</h2>

      <div className="projects-grid">
        <ProjectCard
          title="Application d’inscription – SOS Casamance"
          context="Stage de 1re année · Mai – Juillet 2025"
          description="Développement d’une application desktop permettant la gestion des inscriptions des apprenants aux cours de français. Solution pensée pour être gratuite, simple d’utilisation et facilement déployable."
          tech={["Python", "Tkinter", "Google Sheets", "Inno Setup"]}
        />

        <ProjectCard
          title="Stage de 2e année – So-Innov"
          context="Stage en cours · Décembre 2025 – Janvier 2026"
          description="Stage de deuxième année de BTS SIO option SLAM. Les missions et projets réalisés seront détaillés à l’issue du stage."
          tech={["À venir"]}
        />

        <ProjectCard
          title="Carnet de voyage"
          context="Projet académique"
          description="Conception d’une application web permettant de gérer des destinations, des souvenirs et des contenus dynamiques via une base de données."
          tech={["PHP", "JavaScript", "MySQL"]}
        />

        <ProjectCard
          title="Portfolio personnel"
          context="Projet personnel"
          description="Création d’un portfolio moderne afin de présenter mon parcours, mes compétences et mes projets dans une interface élégante et responsive."
          tech={["React", "CSS", "Framer Motion"]}
        />
      </div>
    </Section>
  );
}
