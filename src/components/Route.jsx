import { CH, STOPS, CORE } from "../journey.js";

const pos = (a) => `${(a / 3) * 100}%`;

export default function Route({ s, onGo }) {
  const at = CH[s.ch].at;
  return (
    <section className="route" aria-label="Where Mado is">
      <div className="track">
        <div className="line" />
        <div className="done" style={{ width: pos(at) }} />
        {STOPS.map(([name, sub], i) => (
          <div key={name}>
            <div className={"node" + (i === 2 && s.ch >= 6 ? " v" : "")} style={{ left: pos(i) }} />
            <div className="lbl" style={{ left: pos(i) }}>
              {name}<br /><span style={{ fontSize: ".72rem" }}>{sub}</span>
            </div>
          </div>
        ))}
        <div className="me" style={{ left: pos(at) }} title="Mado">M</div>
      </div>
      <div className="steps">
        {CORE.map((i, k) => (
          <button key={i} className={i === s.ch ? "cur" : i <= s.max ? "seen" : ""} disabled={i > s.max}
            aria-label={`Step ${k + 1}: ${CH[i].title}`} title={CH[i].title} onClick={() => onGo(i)}>
            {k + 1}
          </button>
        ))}
      </div>
    </section>
  );
}
