import { useState } from "react";
import Section from "../components/Section";

import ilac from "../assets/certifications/ilac.png";
import ciscoCyber from "../assets/certifications/cisco-cybersecurity.png";
import ciscoNetwork from "../assets/certifications/cisco-networking.png";

export default function Certifications() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <Section id="certifications">
      <h2>Certifications</h2>

      <div className="certifications-grid">
        <div
          className="certification-card"
          onClick={() => setSelectedImage(ilac)}
        >
          <img
            src={ilac}
            alt="Certification ILAC"
            className="certification-image"
          />
          <h4>High Advanced English</h4>
          <p>ILAC – Toronto</p>
        </div>

        <div
          className="certification-card"
          onClick={() => setSelectedImage(ciscoCyber)}
        >
          <img
            src={ciscoCyber}
            alt="Cisco Introduction to Cybersecurity"
            className="certification-image"
          />
          <h4>Introduction to Cybersecurity</h4>
          <p>Cisco Networking Academy</p>
        </div>

        <div
          className="certification-card"
          onClick={() => setSelectedImage(ciscoNetwork)}
        >
          <img
            src={ciscoNetwork}
            alt="Cisco Networking Basics"
            className="certification-image"
          />
          <h4>Networking Basics</h4>
          <p>Cisco Networking Academy</p>
        </div>
      </div>

      {/* MODAL */}
      {selectedImage && (
        <div
          className="certification-modal"
          onClick={() => setSelectedImage(null)}
        >
          <span className="certification-close">&times;</span>
          <img src={selectedImage} alt="Certification agrandie" />
        </div>
      )}
    </Section>
  );
}
