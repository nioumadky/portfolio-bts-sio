import Section from "../components/Section";

export default function CV() {
  return (
    <Section id="cv">
      <h2>Curriculum Vitae</h2>

      <p>Vous pouvez consulter et télécharger mon CV au format PDF.</p>

      <button
        style={{
          marginTop: "1.5rem",
          background: "var(--brown)",
          color: "white",
          border: "none",
          padding: "12px 28px",
          borderRadius: "999px",
          cursor: "pointer",
        }}
      >
        Télécharger mon CV
      </button>
    </Section>
  );
}
