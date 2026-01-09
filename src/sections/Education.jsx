import Section from "../components/Section";

export default function Education() {
  return (
    <Section id="formations">
      <h2>Formations</h2>

      <div className="education-grid">
        {/* BTS SIO */}
        <div className="education-card">
          <h3>BTS SIO – option SLAM</h3>
          <span className="education-meta">
            2024 – 2026 · Lycée Turgot, Paris
          </span>
          <p>
            Formation orientée vers le développement d’applications, la
            programmation web, la gestion de bases de données et la conduite de
            projets informatiques.
          </p>
        </div>

        {/* ILAC */}
        <div className="education-card">
          <h3>High-Advanced English Course</h3>
          <span className="education-meta">
            2023 (6 mois) · ILAC, Toronto – Canada
          </span>
          <p>
            Formation intensive en anglais visant à renforcer les compétences
            linguistiques, l’expression orale et la compréhension écrite dans un
            contexte international.
          </p>
        </div>

        {/* BAC */}
        <div className="education-card">
          <h3>Baccalauréat STMG</h3>
          <span className="education-meta">
            2019 – 2022 · Lycée International Honoré de Balzac, Paris
          </span>
          <p>
            Formation en sciences et technologies du management et de la
            gestion, avec des bases en économie, droit et systèmes
            d’information.
          </p>
        </div>
      </div>
    </Section>
  );
}
