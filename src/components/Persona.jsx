import { PERSONA } from "../content.js";

export default function Persona({ open }) {
  return (
    <details className="persona" open={open}>
      <summary>
        <span className="av">M</span>
        <span><b>Mado Kiese</b><br /><small>Farmer and mother of four · amber at her first visit</small></span>
      </summary>
      <dl>{PERSONA.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <div className="pcards">
        {PERSONA.cards.map(([h, items]) => (
          <div key={h}><h3>{h}</h3><ul>{items.map((t) => <li key={t}>{t}</li>)}</ul></div>
        ))}
      </div>
    </details>
  );
}
