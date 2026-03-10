import Section from "../components/Section";

export default function Watch() {
  return (
    <Section id="veille">
      <div className="watch-text">
        <h2>Veille informatique – Usurpation d’identité numérique</h2>

        <p>
          Dans le cadre de mon BTS SIO, j’ai réalisé une veille informatique sur
          l’usurpation d’identité numérique. Aujourd’hui, la société est de plus
          en plus hyperconnectée et de nombreuses organisations collectent une
          grande quantité de données personnelles. Cette massification des
          données peut représenter une opportunité pour les cybercriminels, qui
          les utilisent pour des fraudes, du phishing ou des piratages de
          comptes.
        </p>

        <p>
          À travers l’analyse d’articles provenant de sources fiables comme
          <strong> Le Monde</strong>, <strong>L’Usine Digitale</strong>,
          <strong> Euronews</strong> ou encore des sources institutionnelles
          gouvernementales, j’ai étudié plusieurs cyberattaques récentes
          touchant des entreprises, des institutions et des utilisateurs.
        </p>

        <p>
          Cette veille m’a permis de comprendre les risques liés à la sécurité
          de l’identité numérique et m’a conduit à formuler la problématique
          suivante :
        </p>

        <blockquote className="watch-problem">
          <strong>
            « Dans une société hyperconnectée marquée par la massification des
            données, comment préserver la sécurité de l’identité numérique face
            aux cybermenaces ? »
          </strong>
        </blockquote>
      </div>
      {/* ARTICLES */}
      <div className="watch-grid">
        <div className="watch-card">
          <h4>Usurpation d’identité sur les réseaux sociaux</h4>
          <p>
            Une femme a été victime d’une escroquerie après avoir été contactée
            par un faux profil se faisant passer pour l’acteur Brad Pitt. Les
            cybercriminels ont utilisé les réseaux sociaux pour manipuler la
            victime et lui soutirer une importante somme d’argent. Cette affaire
            illustre les dangers de l’usurpation d’identité et de l’ingénierie
            sociale en ligne.
          </p>
          <a
            href="https://www.lemonde.fr/intimites/article/2025/09/24/anne-deneuchatel-arnaquee-par-le-faux-brad-pitt-il-a-appuye-sur-chacune-de-mes-angoisses-pour-etendre-son-emprise_6642822_6190330.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lire l’article (Le Monde)
          </a>
        </div>

        <div className="watch-card">
          <h4>Cyberattaque contre La Poste</h4>
          <p>
            La Poste a été victime d’une cyberattaque par déni de service
            distribué (DDoS). Même si ce type d’attaque ne vole pas forcément
            des données, il peut perturber fortement les services numériques et
            affecter les utilisateurs. Cet exemple montre que la disponibilité
            des systèmes est aussi essentielle que la protection des données.
          </p>
          <a
            href="https://www.usine-digitale.fr/cybersecurite/cyberattaque-contre-la-poste-lattaque-par-deni-de-service-une-operation-en-apparence-basique-aux-consequences-parfois-lourdes.YSPY56WMFZAYTN5FQ5UDIJIA7U.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lire l’article (L’Usine Digitale)
          </a>
        </div>

        <div className="watch-card">
          <h4>Stratégie nationale de cybersécurité 2026-2030</h4>
          <p>
            Le gouvernement français a lancé une stratégie nationale visant à
            renforcer la protection des citoyens, des entreprises et des
            infrastructures critiques face aux cyberattaques. Cette stratégie
            repose notamment sur le développement des compétences en
            cybersécurité et la coopération internationale.
          </p>
          <a
            href="https://www.entreprises.gouv.fr/la-dge/actualites/la-strategie-nationale-de-cybersecurite-pour-2026-2030"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lire l’article (Gouvernement)
          </a>
        </div>

        <div className="watch-card">
          <h4>Les escroqueries deepfake en forte hausse</h4>
          <p>
            Les cybercriminels utilisent désormais l’intelligence artificielle
            pour créer des vidéos ou des voix imitant des personnes réelles. Ces
            deepfakes rendent les escroqueries beaucoup plus crédibles et
            représentent une nouvelle forme d’usurpation d’identité numérique.
          </p>
          <a
            href="https://fr.euronews.com/my-europe/2026/02/23/les-niveaux-record-des-escroqueries-deepfake-qui-ciblent-les-utilisateurs-des-reseaux-soci"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lire l’article (Euronews)
          </a>
        </div>
      </div>

      {/* BOUTONS VEILLE */}
      <div className="buttons-group">
        <a
          href="/veille-technologique.xlsx"
          className="button-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          📊 Tableau de veille (Excel)
        </a>

        <a
          href="/veille_usurpation.pdf"
          className="button-secondary"
          target="_blank"
          rel="noopener noreferrer"
        >
          📄 Synthèse de veille (PDF)
        </a>
      </div>
    </Section>
  );
}
