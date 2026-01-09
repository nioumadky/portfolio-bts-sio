import Section from "../components/Section";

export default function Profile() {
  return (
    <Section id="profil">
      <h2>Profil</h2>

      <p className="intro-line">
        Je suis actuellement étudiante en <span className="glow">BTS SIO</span>{" "}
        (Services Informatiques aux Organisations), option{" "}
        <span className="glow">SLAM</span> (Solutions Logicielles et
        Applications Métiers) au <span className="glow">Lycée Turgot</span> à
        Paris 🎓📍.
      </p>

      <p>
        Cette formation est orientée vers le développement d’applications 💻 et
        la mise en œuvre de solutions informatiques adaptées aux besoins des
        organisations.
      </p>

      <p>
        Au cours de mon BTS, j’ai travaillé sur différents projets scolaires et
        réalisé des stages qui m’ont permis de découvrir le développement, la
        cybersécurité 🔐, ainsi que les systèmes et les réseaux 🌐.
      </p>

      <p>
        Ce portfolio a pour objectif de présenter mon parcours, mes compétences,
        ainsi que les projets et expériences professionnelles que j’ai pu
        réaliser pendant ma formation. Vous y trouverez également mon CV 📄, mes
        certifications 🏅 et une veille technologique réalisée tout au long de
        mes études 📊.
      </p>
    </Section>
  );
}
