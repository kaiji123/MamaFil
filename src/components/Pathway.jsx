import { WARD } from "../content.js";

// Vanga's maternity pathway (from the team's flowchart), with Mado's route lit.
export default function Pathway({ s, onStep }) {
  const walking = s.ch === 8, before = s.ch < 8;
  const state = (n, i) => {
    if (s.ward > i) return "done";
    if (walking && s.ward === i) return "now";
    if (s.prep.includes(n.id)) return "prep";
    return "";
  };
  return (
    <section className="pathway" aria-label="Vanga maternity pathway">
      <div className="pw-h">
        <h3>Vanga maternity pathway</h3>
        <span className="legend"><i className="prep" />Decided before she arrived <i className="done" />Done</span>
      </div>
      <p className="sub">
        {before ? "Her route through the ward. Steps the alert and referral settle in advance light up as they happen." : walking ? "Mado is at the door. Walk her through." : "Mado's route through the ward, complete."}
      </p>
      <ol>
        {WARD.map((n, i) => (
          <li key={n.id} className={`${n.kind || "box"} ${state(n, i)}`}>
            <div className="nd">
              <span className="lb">{n.label}</span>
              {n.ans && <span className="ans">{n.ans}</span>}
              {n.who && <span className="who">{n.who}</span>}
              {state(n, i) === "prep" && <span className="tag">Ready before arrival</span>}
            </div>
            {n.alt && <span className="alt">{n.alt}</span>}
          </li>
        ))}
      </ol>
      {walking && (
        <button className="wardbtn" disabled={s.ward >= WARD.length} onClick={onStep}>
          {s.ward >= WARD.length ? "Mado and B1 are in post-partum care" : `Next on the ward: ${WARD[s.ward].label}`}
        </button>
      )}
    </section>
  );
}
