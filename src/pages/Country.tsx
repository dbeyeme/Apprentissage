import { Link, Navigate, useParams } from "react-router-dom";
import { AgentBlock } from "../components/AgentBlock";
import { Meters } from "../components/Meters";
import { DOCTRINE_LABELS, getCountry } from "../data/world";

export function Country() {
  const { id } = useParams();
  const country = id ? getCountry(id) : undefined;

  if (!country) {
    return <Navigate to="/atlas" replace />;
  }

  return (
    <main>
      <div className="shell page-hero">
        <div className="section__eyebrow">{country.region}</div>
        <h1>{country.name}</h1>
        <p>{country.counterThesis}</p>
      </div>

      <div className="shell country-layout">
        <div>
          <div className="panel" style={{ marginTop: 0 }}>
            <h2>Schéma réel</h2>
            <p className="muted">{country.realPattern}</p>
          </div>

          <div className="panel">
            <h2>Contre-thèse Alterum</h2>
            <p className="counter">{country.counterThesis}</p>
            <p style={{ marginTop: "0.75rem" }}>
              Doctrine dominante :{" "}
              <span className={`tag tag--${country.agentDoctrine}`}>
                {DOCTRINE_LABELS[country.agentDoctrine]}
              </span>
            </p>
          </div>

          <div className="panel">
            <h2>Cabinet parallèle</h2>
            <AgentBlock agent={country.president} />
            {country.cabinet.map((agent) => (
              <AgentBlock key={agent.id} agent={agent} />
            ))}
          </div>
        </div>

        <aside>
          <div className="panel" style={{ marginTop: 0 }}>
            <h2>État des lieux</h2>
            <p className="muted" style={{ marginBottom: "1rem" }}>
              Baseline avant simulation — capital {country.capital}.
            </p>
            <Meters values={country.baseline} />
          </div>

          <div className="panel">
            <h2>Crises critiques</h2>
            <div className="crisis-list">
              {country.crises.map((crisis) => (
                <Link
                  key={crisis.id}
                  className="crisis-link"
                  to={`/pays/${country.id}/crise/${crisis.id}`}
                >
                  <div className={`severity severity--${crisis.severity}`}>
                    {crisis.severity}
                  </div>
                  <h3>{crisis.title}</h3>
                  <p className="muted">{crisis.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
