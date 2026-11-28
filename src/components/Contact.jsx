import FeaturePhone from "./FeaturePhone.jsx";
import { CallScreen } from "./Phone.jsx";
import { CALL_STEP } from "../journey.js";
import DangerCards from "./DangerCards.jsx";
import { NETWORK } from "../content.js";

export function ContactPhone({ s, act, person = "pascal" }) {
  if (person !== "pascal") {
    const p = NETWORK[person];
    if (p.map && p.map.phone.startsWith("No phone"))
      return <div className="phone fphone"><div className="who"><b>{p.name}</b><br />{p.sub}</div><div className="lcdscreen"><div className="lempty">No phone<div className="en">Esther tells her by word of mouth.</div></div></div></div>;
    return <FeaturePhone s={s} name={p.name} sub={p.sub} whos={p.whos} signal="▮▯▯" />;
  }
  if (s.ch === CALL_STEP && s.call)
    return (
      <div className="phone fphone">
        <div className="who"><b>Pascal</b><br />Mado's husband · basic phone · on the motorbike</div>
        <div className="wa"><CallScreen call={s.call} act={act} /></div>
      </div>
    );
  const canReply = s.ch === 3 && s.flags.p !== 3;
  return (
    <FeaturePhone s={s} name="Pascal" sub="Mado's husband · basic phone, no data" whos={["Pascal", "Pascal → 2020"]}>
      {canReply && (
        <div className="keys3">
          <button onClick={() => act("pascal:0")}>0457 0<span>no danger sign</span></button>
          <button className="red" onClick={() => act("pascal:1")}>0457 1<span>bleeding</span></button>
        </div>
      )}
    </FeaturePhone>
  );
}

// What Pascal holds: his role, the danger-sign card and his checklist.
export function ContactPanel({ s, person = "pascal" }) {
  if (person !== "pascal") return <OtherPanel s={s} p={NETWORK[person]} />;
  const ready = [
    ["Told she needs extra care, and the plan", s.ch >= 1],
    ["Transport arranged: neighbour's motorbike", !!s.transport],
    ["Passport goes with her", s.ch >= 6],
    ["Ready to give blood at Vanga", s.ch >= 6],
  ];
  return (
    <section className="panel">
      <h3>What Pascal holds</h3>
      <p className="sub">He is told what Mado agreed to share: that she needs extra care, and the plan. Not the medical reason.</p>
      <ul className="checks">
        {ready.map(([t, ok]) => <li key={t} className={ok ? "ok" : ""}>{ok ? "✓" : "○"} {t}</li>)}
      </ul>
      <div style={{ marginTop: 14 }}>
        <DangerCards highlight={s.signs} focus="companion" title="Let's Talk cards" sub={NETWORK.pascal.cardsSub} />
      </div>
    </section>
  );
}

function OtherPanel({ s, p }) {
  return (
    <section className="panel">
      <h3>What {p.name} holds</h3>
      <ul className="checks">
        {p.holds(s).map(([t, ok]) => <li key={t} className={ok ? "ok" : ""}>{ok ? "✓" : "○"} {t}</li>)}
      </ul>
      <div style={{ marginTop: 14 }}>
        <DangerCards highlight={p.focus === "ask" ? [] : s.signs} focus={p.focus} title="Let's Talk cards" sub={p.cardsSub} />
      </div>
    </section>
  );
}
