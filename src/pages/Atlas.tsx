import { Link } from "react-router-dom";
import { DOCTRINE_LABELS, countries } from "../data/world";

export function Atlas() {
  return (
    <main>
      <div className="shell page-hero">
        <div className="section__eyebrow">Atlas Alterum</div>
        <h1>Huit États, huit contre-gouvernements</h1>
        <p>
          Chaque fiche présente le schéma réel du pays, la contre-thèse des agents, le cabinet
          et les crises critiques à simuler.
        </p>
      </div>
      <div className="shell" style={{ paddingBottom: "4rem" }}>
        <div className="atlas-grid">
          {countries.map((country) => (
            <Link key={country.id} to={`/pays/${country.id}`} className="atlas-item">
              <div className="atlas-item__region">{country.region}</div>
              <h3>{country.name}</h3>
              <p>{country.counterThesis}</p>
              <div className="atlas-item__meta">
                <span>{country.capital}</span>
                <span className={`tag tag--${country.agentDoctrine}`}>
                  {DOCTRINE_LABELS[country.agentDoctrine]}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
