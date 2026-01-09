import Sidebar from "./components/Sidebar";

// Sections
import Hero from "./sections/Hero";
import Profile from "./sections/Profile";
import Education from "./sections/Education";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Certifications from "./sections/Certifications";
import Watch from "./sections/Watch";
import CV from "./sections/CV";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <>
      {/* NAVBAR LATÉRALE */}
      <Sidebar />

      {/* CONTENU PRINCIPAL */}
      <main className="main-content">
        <Hero />
        <Profile />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Watch />
        <CV />
        <Contact />
      </main>
    </>
  );
}
