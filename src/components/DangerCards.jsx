import { useState } from "react";
import { SIGNS, ASK, COMPANION, act } from "../cards.js";

// The team's danger-sign cards: pick a sign, read its Ask & Explain, Act and Companion role.
export default function DangerCards({ highlight = [], focus = "ask", title = "Danger-sign cards", sub }) {
  const [open, setOpen] = useState(highlight[0] || 1);
  const n = highlight.length && !highlight.includes(open) && open === 1 ? highlight[0] : open;
  const [fr, en, symFr, symEn] = SIGNS[n - 1];
  const [actFr, actEn] = act(n);
  return (
    <section className="cards" aria-label={title}>
      <h3>{title}</h3>
      {sub && <p className="sub">{sub}</p>}
      <div className="deck" role="tablist">
        {SIGNS.map((sg, i) => (
          <button key={i} role="tab" aria-selected={n === i + 1}
            className={(n === i + 1 ? "on " : "") + (highlight.includes(i + 1) ? "hit" : "")} onClick={() => setOpen(i + 1)}>
            <b>{i + 1}</b>{sg[1]}
          </button>
        ))}
      </div>
      <article className="card1">
        <h4>{n} · {en}</h4>
        <div className={"part" + (focus === "ask" ? " focus" : "")}>
          <div className="ph">Ask &amp; explain</div>
          <p><b>Symptoms:</b> {symEn}</p>
          <ul>{ASK.map(([, e]) => <li key={e}>{e}</li>)}</ul>
        </div>
        <div className={"part act" + (focus === "act" ? " focus" : "")}>
          <div className="ph">Act</div>
          <p>{actEn}</p>
        </div>
        <div className={"part" + (focus === "companion" ? " focus" : "")}>
          <div className="ph">Companion role</div>
          <ul>{COMPANION.map(([, e]) => <li key={e}>{e}</li>)}</ul>
        </div>
      </article>
    </section>
  );
}
