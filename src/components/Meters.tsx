import {
  INDICATOR_LABELS,
  type IndicatorKey,
} from "../data/world";

interface MetersProps {
  values: Record<IndicatorKey, number>;
}

export function Meters({ values }: MetersProps) {
  return (
    <div className="meters" aria-label="Indicateurs de l'État">
      {(Object.keys(INDICATOR_LABELS) as IndicatorKey[]).map((key) => (
        <div key={key}>
          <div className="meter__label">
            <span>{INDICATOR_LABELS[key]}</span>
            <span>{values[key]}</span>
          </div>
          <div className="meter__track" aria-hidden="true">
            <div
              className="meter__fill"
              style={{ width: `${Math.max(0, Math.min(100, values[key]))}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
