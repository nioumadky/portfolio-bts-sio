import { motion } from "framer-motion";

export default function ProjectCard({
  title,
  context,
  description,
  tech,
  report,
}) {
  return (
    <motion.div
      className="project-card"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <h3>{title}</h3>

      <div className="project-meta">{context}</div>

      <p>{description}</p>

      <div className="project-tags">
        {tech.map((item, index) => (
          <span key={index} className="project-tag">
            {item}
          </span>
        ))}
      </div>

      {/* BOUTON RAPPORT */}
      {report && (
        <div className="project-report">
          <a
            href={report}
            className="button-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            📄 Télécharger le rapport
          </a>
        </div>
      )}
    </motion.div>
  );
}
