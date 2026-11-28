import { MAP } from "../network.js";

const RING = { household: "Household: daily check-in", village: "Village: a job each", health: "Health workers: alerts" };
const C = (n) => (n.ring === "household" ? "var(--green)" : n.ring === "village" ? "var(--amber)" : n.ring === "health" ? "var(--accent)" : "var(--amber)");

// Mado's community network (the team's map). People whose phone got a message at this step glow.
export default function NetworkMap({ s, selected, onPick }) {
  const c = MAP[0];
  const who = s.feed.filter((f) => f.ch === s.ch).map((f) => f.who.split(" → ")[0]);
  const isActive = (n) =>
    n.id === "D" ? who.some((w) => w.startsWith("Didier")) :
    n.id === "V" ? who.some((w) => /Vanga|Dr de garde|Équipe/.test(w)) :
    n.id === "E" ? s.msgs.some((m) => m.ch === s.ch) :
    n.id !== "0" && who.some((w) => n.name === w || n.name.endsWith(" " + w));
  const sel = MAP.find((n) => n.id === selected) || c;
  return (
    <section className="panel netmap">
      <h3>Mado's community network</h3>
      <p className="sub">Tap a person. Mado chooses who is in it and what each person is told. Glowing: a message reached them at this step.</p>
      <svg viewBox="70 92 610 488" role="group" aria-label="Mado's community network">
        <circle cx={c.x} cy={c.y} r="105" className="ring" />
        <circle cx={c.x} cy={c.y} r="200" className="ring" />
        {MAP.slice(1).map((n) => (
          <line key={"l" + n.id} x1={c.x} y1={c.y} x2={n.x} y2={n.y} stroke={C(n)} strokeWidth={n.ring === "household" ? 3 : 2} opacity=".55" strokeDasharray={n.ring === "health" ? "6 5" : undefined} />
        ))}
        {MAP.map((n) => {
          const me = n.id === "0", on = isActive(n);
          return (
            <g key={n.id} className={"nnode" + (selected === n.id ? " sel" : "") + (on ? " on" : "")} tabIndex="0" role="button" aria-label={`${n.name}, ${n.role}`}
              onClick={() => onPick(n.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(n.id); } }}>
              {on && !me && <circle cx={n.x} cy={n.y} r={n.r + 9} className="glow" />}
              <circle cx={n.x} cy={n.y} r={n.r} fill={me ? "var(--amber)" : "var(--surface)"} stroke={me ? "none" : C(n)} strokeWidth="4" />
              <text x={n.x} y={n.y + (me ? 6 : 5)} textAnchor="middle" className={"ni" + (me ? " big" : "")}>{me ? "Mado" : n.ini}</text>
              {!me && <text x={n.x} y={n.y + n.r + 16} textAnchor="middle" className="nl">{n.label}</text>}
            </g>
          );
        })}
      </svg>
      <div className="legend2">{Object.entries(RING).map(([k, v]) => <span key={k}><i className={k} />{v}</span>)}</div>
      <div className="ncard"><b>{sel.name}</b> · {sel.role}<dl><dt>Phone</dt><dd>{sel.phone}</dd><dt>Told</dt><dd>{sel.told}</dd><dt>Does</dt><dd>{sel.does}</dd></dl></div>
    </section>
  );
}
