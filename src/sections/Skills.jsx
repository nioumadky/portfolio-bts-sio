import { useState } from "react";
import Section from "../components/Section";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPhp,
  FaGitAlt,
  FaGithub,
  FaPython,
} from "react-icons/fa";
import { SiMysql } from "react-icons/si";

import tableauSyntheseImg from "../assets/tableau-synthese.png";

export default function Skills() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <Section id="competences">
      <h2>Compétences</h2>

      <h3>Langages & technologies</h3>

      <div className="skills-grid">
        <div className="skill-card">
          <FaHtml5 className="skill-icon html" />
          <span className="skill-name">HTML</span>
        </div>

        <div className="skill-card">
          <FaCss3Alt className="skill-icon css" />
          <span className="skill-name">CSS</span>
        </div>

        <div className="skill-card">
          <FaJs className="skill-icon js" />
          <span className="skill-name">JavaScript</span>
        </div>

        <div className="skill-card">
          <FaReact className="skill-icon react" />
          <span className="skill-name">React</span>
        </div>

        <div className="skill-card">
          <FaPhp className="skill-icon php" />
          <span className="skill-name">PHP</span>
        </div>

        <div className="skill-card">
          <FaPython className="skill-icon python" />
          <span className="skill-name">Python</span>
        </div>

        <div className="skill-card">
          <SiMysql className="skill-icon mysql" />
          <span className="skill-name">MySQL</span>
        </div>

        <div className="skill-card">
          <FaGitAlt className="skill-icon git" />
          <span className="skill-name">Git</span>
        </div>

        <div className="skill-card">
          <FaGithub className="skill-icon github" />
          <span className="skill-name">GitHub</span>
        </div>
      </div>

      <div className="skills-divider"></div>

      <h3>Compétences professionnelles</h3>

      <div className="soft-skills-grid">
        <div className="soft-skill-card">
          <h4>Analyse des besoins</h4>
          <p>
            Compréhension des attentes utilisateurs et traduction en solutions
            techniques adaptées.
          </p>
        </div>

        <div className="soft-skill-card">
          <h4>Gestion de projet</h4>
          <p>
            Organisation du travail, planification des tâches et respect des
            délais.
          </p>
        </div>

        <div className="soft-skill-card">
          <h4>Autonomie</h4>
          <p>
            Capacité à travailler seule tout en sachant demander de l’aide
            lorsque nécessaire.
          </p>
        </div>

        <div className="soft-skill-card">
          <h4>Travail en équipe</h4>
          <p>
            Collaboration efficace avec différents profils dans un cadre
            scolaire ou professionnel.
          </p>
        </div>
      </div>

      <div className="skills-divider"></div>

      <h3>Systèmes, réseaux et cybersécurité</h3>

      <div className="tech-domains">
        <div className="tech-domain-card">
          <h4>Systèmes</h4>
          <ul>
            <li>Windows : configuration et outils système</li>
            <li>Linux : terminal et commandes de base</li>
            <li>Gestion de fichiers et services</li>
          </ul>
        </div>

        <div className="tech-domain-card">
          <h4>Réseaux</h4>
          <ul>
            <li>IP, DNS, sous-réseaux</li>
            <li>Serveur web Apache</li>
            <li>FTP, SSH</li>
            <li>DHCP, routage</li>
            <li>Machines virtuelles</li>
          </ul>
        </div>

        <div className="tech-domain-card">
          <h4>Cybersécurité</h4>
          <ul>
            <li>Bonnes pratiques de sécurité</li>
            <li>Phishing, malwares</li>
            <li>Identification de vulnérabilités</li>
            <li>Firewalls, antivirus</li>
            <li>EBIOS, PIA</li>
          </ul>
        </div>
      </div>

      <div className="skills-divider"></div>

      <h3>Tableau de synthèse</h3>

      <div className="synthese-wrapper">
        <div
          className="synthese-card"
          onClick={() => setSelectedImage(tableauSyntheseImg)}
        >
          <img
            src={tableauSyntheseImg}
            alt="Aperçu du tableau de synthèse"
            className="synthese-image"
          />
          <h4>Tableau de synthèse BTS SIO</h4>
          <p>Cliquez pour agrandir l’aperçu</p>
        </div>

        <div className="buttons-group">
          <a
            href="/niouma-diakhaby-tableau-synthese.pdf"
            className="button-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            📄 Ouvrir le PDF
          </a>
        </div>
      </div>

      {selectedImage && (
        <div
          className="certification-modal"
          onClick={() => setSelectedImage(null)}
        >
          <span className="certification-close">&times;</span>
          <img src={selectedImage} alt="Tableau de synthèse agrandi" />
        </div>
      )}
    </Section>
  );
}
