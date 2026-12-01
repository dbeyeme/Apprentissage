import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Meters } from "../components/Meters";
import {
  INDICATOR_LABELS,
  clampIndicator,
  getCountry,
  type Decision,
  type IndicatorKey,
} from "../data/world";

function applyDecision(
  baseline: Record<IndicatorKey, number>,
  decision: Decision,
): Record<IndicatorKey, number> {
  const next = { ...baseline };
  for (const consequence of decision.consequences) {
    for (const [key, delta] of Object.entries(consequence.deltas) as [
      IndicatorKey,
      number,
    ][]) {
      next[key] = clampIndicator(next[key] + delta);
    }
  }
  return next;
}

export function Simulate() {
  const { id, crisisId } = useParams();
  const country = id ? getCountry(id) : undefined;
  const crisis = country?.crises.find((c) => c.id === crisisId);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = useMemo(
    () => crisis?.decisions.find((d) => d.id === selectedId) ?? null,
    [crisis, selectedId],
  );

  const projected = useMemo(() => {
    if (!country || !selected) return null;
    return applyDecision(country.baseline, selected);
  }, [country, selected]);

  if (!country || !crisis) {
    return <Navigate to="/atlas" replace />;
  }

  return (
    <main>
      <div className="shell page-hero">
        <div className="section__eyebrow">
          <Link to={`/pays/${country.id}`}>{country.name}</Link> · simulation
        </div>
        <h1>{crisis.title}</h1>
        <p>{crisis.summary}</p>
        <p style={{ marginTop: "0.75rem" }}>
          <strong>Enjeu :</strong> {crisis.stakes}
        </p>
      </div>

      <div className="shell sim-layout">
        <section>
          <h2 style={{ fontSize: "1.3rem", marginBottom: "0.85rem" }}>
            Décisions du cabinet {country.president.name}
          </h2>
          <div className="decision-stack">
            {crisis.decisions.map((decision) => (
              <button
                key={decision.id}
                type="button"
                className="decision"
                aria-pressed={selectedId === decision.id}
                onClick={() => setSelectedId(decision.id)}
              >
                <h3>{decision.title}</h3>
                <p>{decision.rationale}</p>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: "1.3rem", marginBottom: "0.85rem" }}>
            Chaîne de conséquences
          </h2>

          {!selected && (
            <div className="empty-hint">
              Sélectionnez une décision pour déployer les effets immédiats, à 12 mois et à 5
              ans — puis comparez l’état projeté.
            </div>
          )}

          {selected && (
            <>
              <div className="timeline">
                {selected.consequences.map((consequence) => (
                  <article key={consequence.delay} className="timeline__item">
                    <div className="timeline__when">{consequence.delay}</div>
                    <p>{consequence.text}</p>
                    <div className="delta-row">
                      {(
                        Object.entries(consequence.deltas) as [IndicatorKey, number][]
                      ).map(([key, delta]) => (
                        <span
                          key={key}
                          className={`delta ${delta >= 0 ? "delta--up" : "delta--down"}`}
                        >
                          {INDICATOR_LABELS[key]} {delta >= 0 ? "+" : ""}
                          {delta}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              {projected && (
                <div className="panel">
                  <h2>État projeté (cumul 5 ans)</h2>
                  <p className="muted" style={{ marginBottom: "1rem" }}>
                    Comparaison après agrégation des trois horizons de la décision choisie.
                  </p>
                  <Meters values={projected} />
                  <div style={{ marginTop: "1.25rem" }}>
                    <Link className="btn btn--ghost" to={`/pays/${country.id}`}>
                      Retour au cabinet
                    </Link>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
