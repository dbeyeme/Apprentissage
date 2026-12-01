import { Link } from "react-router-dom";

export function Method() {
  return (
    <main>
      <div className="shell page-hero">
        <div className="section__eyebrow">Méthode</div>
        <h1>Un monde parallèle, pas une oracle</h1>
        <p>
          Alterum combine fiction politique dirigée et simulation de causalité. L’objectif :
          rendre visibles les enchaînements qu’un slogan efface.
        </p>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="principles">
            <article className="principle">
              <h3>1. Lire le schéma réel</h3>
              <p>
                Pour chaque pays, on isole un motif structurel — polarisation, rente,
                démographie, guerre, extraction — sans caricature médiatique.
              </p>
            </article>
            <article className="principle">
              <h3>2. Inverser l’angle mort</h3>
              <p>
                Le cabinet agent est « adapté au contraire » : il corrige le biais dominant du
                pays plutôt que de le reproduire.
              </p>
            </article>
            <article className="principle">
              <h3>3. Fixer une doctrine</h3>
              <p>
                Nationaliste (souveraineté concrète), internationaliste (alliances utiles) ou
                culturel (récit et pluralité). Une boussole, pas un mélange indistinct.
              </p>
            </article>
          </div>

          <div className="panel">
            <h2>Cause et effet</h2>
            <p className="muted" style={{ marginBottom: "1rem" }}>
              Chaque décision déplace cinq indicateurs sur trois horizons temporels. Les
              trajectoires « piège » restent accessibles : elles montrent ce que le monde
              parallèle refuse par défaut.
            </p>
            <div className="principles">
              <article className="principle">
                <h3>Immédiat</h3>
                <p>Réaction politique, rue, marchés, alliés — le bruit de la décision.</p>
              </article>
              <article className="principle">
                <h3>12 mois</h3>
                <p>Premiers résultats structurels : emplois, confiance, capacité étatique.</p>
              </article>
              <article className="principle">
                <h3>5 ans</h3>
                <p>Trajectoire consolidée ou dette politique différée.</p>
              </article>
            </div>
          </div>

          <div style={{ marginTop: "2.5rem" }}>
            <Link className="btn btn--brass" to="/atlas">
              Choisir un État
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
