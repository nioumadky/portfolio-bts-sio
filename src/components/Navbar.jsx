import { useEffect, useState } from "react";

const sections = [
  { id: "profil", label: "Profil" },
  { id: "formations", label: "Formations" },
  { id: "competences", label: "Compétences" },
  { id: "projets", label: "Projets" },
  { id: "veille", label: "Veille" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  // Détection de la section visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6,
      },
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);

      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  // Bloquer le scroll quand le menu est ouvert
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  // Fermer avec la touche Echap
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      {/* Bouton hamburger */}

      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
      >
        {open ? "✕" : "☰"}
      </button>

      {/* Fond derrière le menu */}

      {open && <div className="menu-overlay" onClick={() => setOpen(false)} />}

      {/* Sidebar */}

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-profile">
          <img src="/photo.png" alt="Portrait de Niouma Diakhaby" />

          <h2 className="sidebar-name">Niouma Diakhaby</h2>
        </div>

        <nav className="sidebar-nav">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={active === section.id ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {section.label}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}
