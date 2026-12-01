import { Link } from "react-router-dom";
import { HeroGlobe } from "../components/HeroGlobe";
import { countries } from "../data/world";

export function Home() {
  const preview = countries.slice(0, 6);

  return (
    <>
      <section className="hero">
        <HeroGlobe />
        <div className="shell hero__content">
          <div className="hero__brand">
            Alter<em>um</em>
          </div>
          <h1>Et si des agents IA gouvernaient à la place des dirigeants ?</h1>
          <p>
            Un monde parallèle où chaque État a un cabinet d’agents — nationaliste,
            internationaliste ou culturel — et où chaque décision laisse une trace de cause
            à effet.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--brass" to="/atlas">
              Entrer dans l’atlas
            </Link>
            <Link className="btn btn--ghost" to="/methode" style={{ color: "#E8F2F0", borderColor: "rgba(232,242,240,0.35)" }}>
              Voir la méthode
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section__eyebrow">Principe</div>
          <h2 className="section__title">Gouverner autrement, mesurer les suites</h2>
          <p className="section__lead">
            Alterum ne prédit pas l’avenir. Il propose, pour chaque pays, un contre-gouvernement
            adapté à ses angles morts — puis simule les conséquences.
          </p>
          <div className="principles">
            <article className="principle">
              <h3>Contre-thèse nationale</h3>
              <p>
                Chaque cabinet est conçu comme correctif : là où le réel se fige, l’agent
                ouvre une trajectoire opposée mais crédible.
              </p>
            </article>
            <article className="principle">
              <h3>Doctrines incarnées</h3>
              <p>
                Nationaliste, internationaliste ou culturel : chaque président agent porte une
                boussole claire, jamais un consensus flou.
              </p>
            </article>
            <article className="principle">
              <h3>Cause → effet</h3>
              <p>
                Une décision n’est jamais un slogan. Elle déplace cohésion, économie,
                diplomatie, climat et institutions — immédiatement, à un an, à cinq ans.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className="section__eyebrow">Atlas</div>
          <h2 className="section__title">États sous gouvernance agent</h2>
          <p className="section__lead">
            Choisissez un pays, inspectez son cabinet parallèle, puis lancez une crise pour
            voir la chaîne des conséquences.
          </p>
          <div className="atlas-grid">
            {preview.map((country) => (
              <Link key={country.id} to={`/pays/${country.id}`} className="atlas-item">
                <div className="atlas-item__region">{country.region}</div>
                <h3>{country.name}</h3>
                <p>{country.counterThesis}</p>
                <div className="atlas-item__meta">
                  <span>{country.president.name}</span>
                  <span className={`tag tag--${country.agentDoctrine}`}>
                    {country.agentDoctrine}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <Link className="btn" to="/atlas">
              Ouvrir l’atlas complet
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
