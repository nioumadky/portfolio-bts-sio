import { useEffect, useState } from "react";
import photo from "../assets/photo.jpg";

const sections = [
  { id: "profil", label: "Profil" },
  { id: "formations", label: "Formations" },
  { id: "competences", label: "Compétences" },
  { id: "projets", label: "Projets" },
  { id: "certifications", label: "Certifications" },
  { id: "veille", label: "Veille" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" },
];

export default function Sidebar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside className="sidebar">
      {/* PROFIL */}
      <div className="sidebar-profile">
        <img src={photo} alt="Photo de profil" />
        <h2 className="sidebar-name">Niouma DIAKHABY</h2>
      </div>

      {/* NAVIGATION */}
      <nav className="sidebar-nav">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={active === section.id ? "active" : ""}
          >
            {section.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
