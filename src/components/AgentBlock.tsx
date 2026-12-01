import { DOCTRINE_LABELS, type Agent } from "../data/world";

export function AgentBlock({ agent }: { agent: Agent }) {
  return (
    <article className="agent">
      <div className="agent__role">{agent.role}</div>
      <div className="agent__name">{agent.name}</div>
      <div>
        <span className={`tag tag--${agent.doctrine}`}>
          {DOCTRINE_LABELS[agent.doctrine]}
        </span>
      </div>
      <p className="muted">{agent.style}</p>
      <p>{agent.mandate}</p>
    </article>
  );
}
