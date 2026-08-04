import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function ProjectCard({
  title,
  context,
  description,
  tech,
  report,
  images = [],
}) {
  const [current, setCurrent] = useState(0);
  const [openImage, setOpenImage] = useState(false);

  const nextImage = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  // Navigation clavier + blocage scroll
  useEffect(() => {
    const handleKey = (e) => {
      if (!openImage) return;

      if (e.key === "ArrowRight") {
        setCurrent((prev) => (prev + 1) % images.length);
      }

      if (e.key === "ArrowLeft") {
        setCurrent((prev) => (prev - 1 + images.length) % images.length);
      }

      if (e.key === "Escape") {
        setOpenImage(false);
      }
    };

    window.addEventListener("keydown", handleKey);

    if (openImage) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "auto";
    };
  }, [openImage, images.length]);

  return (
    <>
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

        {images.length > 0 && (
          <>
            <h4 className="project-gallery-title">
              📷 Voir les images du projet
            </h4>

            <div className="carousel">
              {images.length > 1 && (
                <button className="carousel-btn left" onClick={prevImage}>
                  ❮
                </button>
              )}

              <img
                src={images[current]}
                alt={`${title} ${current + 1}`}
                className="carousel-image"
                onClick={() => setOpenImage(true)}
              />

              {images.length > 1 && (
                <button className="carousel-btn right" onClick={nextImage}>
                  ❯
                </button>
              )}
            </div>

            <div className="carousel-dots">
              {images.map((_, index) => (
                <span
                  key={index}
                  className={index === current ? "dot active" : "dot"}
                  onClick={() => setCurrent(index)}
                />
              ))}
            </div>
          </>
        )}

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

      {openImage && (
        <div className="image-modal" onClick={() => setOpenImage(false)}>
          {images.length > 1 && (
            <button
              className="modal-btn left"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
            >
              ❮
            </button>
          )}

          <img
            src={images[current]}
            alt={title}
            className="modal-image"
            onClick={(e) => e.stopPropagation()}
          />

          {images.length > 1 && (
            <button
              className="modal-btn right"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
            >
              ❯
            </button>
          )}
        </div>
      )}
    </>
  );
}
