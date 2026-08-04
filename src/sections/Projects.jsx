import Section from "../components/Section";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <Section id="projets">
      <h2>Projets & Expériences</h2>

      <div className="projects-grid">
        <ProjectCard
          title="Stage 1ère année – SOS Casamance"
          context="Stage de 1re année · Mai – Juillet 2025"
          description="Développement d’une application desktop permettant la gestion des inscriptions des apprenants aux cours de français. L’application a été pensée pour être gratuite, simple d’utilisation et facilement déployable au sein de l’association."
          tech={["Python", "Tkinter", "Google Sheets", "Inno Setup"]}
          report="/rapport-stage-sos-casamance.pdf"
        />

        <ProjectCard
          title="Stage de 2e année – SO-INNOV"
          context="Stage BTS SIO · Décembre 2025 – Janvier 2026"
          description="Stage réalisé chez SO-INNOV dans un projet pédagogique mettant en relation des étudiantes du CNAM et des étudiants de BTS SIO. J’y ai assuré un rôle d’intermédiaire et de coordination : analyse des besoins, reformulation technique, suivi de l’avancement et accompagnement des équipes. En parallèle, j’ai développé Endoé, un prototype d’application mobile dédié au suivi du cycle hormonal avec calendrier interactif, questionnaire bien-être et gestion des données via Firebase."
          tech={[
            "FlutterFlow",
            "Flutter",
            "Dart",
            "Firebase Firestore",
            "Firebase Storage",
            "Xcode",
            "HTML",
            "CSS",
            "JavaScript",
            "Node.js",
            "Gestion de projet",
          ]}
          report="/rapport-stage-so-innov.pdf"
        />

        <ProjectCard
          title="Carnet de voyage"
          context="Projet académique"
          description="Conception d’une application web permettant de gérer des destinations, des souvenirs et des contenus dynamiques via une base de données. Ce projet m’a permis de travailler la structuration des données, la gestion des formulaires et l’affichage dynamique d’informations dans une interface pensée pour l’utilisateur."
          tech={["PHP", "JavaScript", "MySQL"]}
          images={[
            "/images/carnet-voyage1.png",
            "/images/carnet-voyage2.png",
            "/images/carnet-voyage3.png",
          ]}
        />

        <ProjectCard
          title="Portfolio personnel"
          context="Projet personnel"
          description="Création d’un portfolio moderne afin de présenter mon parcours, mes compétences et mes projets dans une interface élégante, animée et responsive. Ce projet m’a permis de travailler l’intégration front-end, l’expérience utilisateur, l’animation d’interface ainsi que la préparation à une mise en ligne avec déploiement sur Vercel."
          tech={["React", "CSS", "Framer Motion", "Vercel"]}
        />
      </div>
    </Section>
  );
}
