import Section from "../components/Section";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {
  return (
    <Section id="contact">
      <h2>Contact</h2>

      <div className="contact-grid">
        {/* INFOS */}
        <div className="contact-info">
          <div className="contact-item">
            <FaEnvelope />
            <span>niouma.dky@gmail.com</span>
          </div>
          <div className="contact-item">
            <FaLinkedin className="contact-icon linkedin" />
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/niouma-diakhaby
            </a>
          </div>

          <div className="contact-item">
            <FaGithub className="contact-icon github" />
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/niouma
            </a>
          </div>

          <div className="contact-item">
            <FaMapMarkerAlt />
            <span>Paris</span>
          </div>
        </div>

        {/* FORMULAIRE */}
        <form className="contact-form">
          <h3>Me contacter</h3>

          <input type="text" placeholder="Nom" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Message" required></textarea>

          <button type="submit">Envoyer</button>
        </form>
      </div>
    </Section>
  );
}
