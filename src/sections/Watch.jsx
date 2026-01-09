import Section from "../components/Section";

export default function Watch() {
  return (
    <Section id="veille">
      <h2>Veille technologique</h2>

      <p>
        Dans des contextes critiques comme le domaine militaire, les
        applications informatiques doivent concilier un haut niveau de sécurité
        et une grande simplicité d’utilisation dans des moments sensibles.
      </p>

      <p>
        Cette veille technologique s’intéresse aux solutions mises en place pour
        garantir la protection des données, limiter les erreurs humaines et
        offrir des interfaces adaptées à des situations sensibles.
      </p>

      {/* CARTES D’ARTICLES */}
      <div className="watch-grid">
        <div className="watch-card">
          <h4>Sécurité des applications critiques</h4>
          <p>
            Présentation des principes de sécurité appliqués aux systèmes
            d’information critiques, notamment la gestion des accès et la
            protection des données.
          </p>
          <a
            href="https://www.ssi.gouv.fr/guide/securite-des-systemes-dinformation/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lire l’article (ANSSI)
          </a>
        </div>

        <div className="watch-card">
          <h4>Cybersécurité et facteur humain</h4>
          <p>
            Analyse de l’impact du comportement des utilisateurs sur la sécurité
            des systèmes et des méthodes pour réduire les risques humains.
          </p>
          <a
            href="https://www.ssi.gouv.fr/actualite/le-facteur-humain-au-coeur-de-la-cybersecurite/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lire l’article (ANSSI)
          </a>
        </div>

        <div className="watch-card">
          <h4>Authentification forte et ergonomie</h4>
          <p>
            Comment mettre en place une authentification robuste tout en
            conservant une expérience utilisateur fluide et efficace.
          </p>
          <a
            href="https://www.nist.gov/publications/digital-identity-guidelines"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lire l’article (NIST)
          </a>
        </div>

        <div className="watch-card">
          <h4>Systèmes d’information en contexte critique</h4>
          <p>
            Présentation des contraintes techniques et organisationnelles liées
            aux systèmes informatiques utilisés dans des environnements à forts
            enjeux.
          </p>
          <a
            href="https://www.enisa.europa.eu/topics/cybersecurity-policy/critical-information-infrastructures"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lire l’article (ENISA)
          </a>
        </div>
      </div>

      {/* BOUTON EXCEL */}
      <div className="buttons-group">
        <a
          href="/veille-technologique.xlsx"
          className="button-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          📊 Suivi de veille (Excel)
        </a>
      </div>
    </Section>
  );
}
