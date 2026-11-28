import FeaturePhone from "./FeaturePhone.jsx";
import { CHECKLIST, HC_WOMEN } from "../content.js";
import DangerCards from "./DangerCards.jsx";

export function HCPhone({ s }) {
  return <FeaturePhone s={s} name="Didier" sub="Nurse, Mbila Health Centre (HC12) · basic phone" signal="▮▮▯"
    whos={["Didier · HC12", "2020 → Didier", "Didier → 2020"]} />;
}

const WEEKS = [14, 14, 23, 28, 35, 36, 36, 36, 36, null, null, null];
function madoStatus(s) {
  const ch = s.ch;
  if (ch < 2) return "Next visit wk 20";
  if (ch === 2) return "Missed wk 20 → seen at home · visit wk 23 done";
  if (ch < 5) return ch === 3 ? "Next visit wk 28 · daily check-ins" : "Travel to Vanga at wk 37";
  if (ch === 5) return s.flags.alert ? "ALERT · on her way to HC12" : "At home";
  if (ch === 6) return "Referred to Vanga · DEP 03:14";
  if (ch === 7) return "On the road to Vanga";
  if (ch === 8) return "Arrived at Vanga · caesarean · outcome received";
  return ch >= 11 ? "Follow-up complete" : "Discharged · postnatal visit J10";
}

export function HCPanel({ s, act }) {
  const red = s.ch >= 6;
  const factors = [
    ["Previous caesarean: needs a facility that can operate", "amber"],
    ["Fifth pregnancy", "amber"],
    ...(red
      ? [["Labour with bleeding", "red"], ["Constant abdominal pain", "red"], ["Pulse 112 with BP 100/60: possible shock", "red"]]
      : [["Blood pressure normal", "green"]]),
  ];
  return (
    <section className="panel">
      <h3>HC12 register</h3>
      <div className="scroll">
        <table className="reg">
          <thead><tr><th>ID</th><th>Name</th><th>Wk</th><th>Risk</th><th>Status</th></tr></thead>
          <tbody>
            <tr className="me">
              <td>HC12-0457</td><td>Mado Kiese</td><td>{WEEKS[s.ch] ?? "J" + (s.ch === 9 ? 6 : s.ch === 10 ? 7 : 42)}</td>
              <td><span className={"pill " + s.level}>{s.level === "red" ? "Red" : "Amber"}</span></td><td>{madoStatus(s)}</td>
            </tr>
            {HC_WOMEN.map(([id, nm, wk, lv, st]) => (
              <tr key={id}><td>{id}</td><td>{nm}</td><td>{wk}</td><td><span className={"pill " + lv}>{lv === "green" ? "Green" : "Amber"}</span></td><td>{st}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="sub">Other names are sample entries.</p>

      <h3 style={{ marginTop: 14 }}>Triage engine: why {red ? "red" : "amber"}</h3>
      <ul className="factors">
        {factors.map(([t, c]) => <li key={t} className={c}>{t}</li>)}
        <li className={"verdict " + (red ? "red" : "amber")}>{red ? "Red: refer now, possible uterine rupture" : "Amber: plan birth at Vanga, travel at 37 weeks"}</li>
      </ul>

      {s.ch >= 6 && (
        <>
          <h3 style={{ marginTop: 14 }}>Before the motorbike leaves</h3>
          <div className="chk">
            {CHECKLIST.map(([fr, en], i) => (
              <label key={fr}>
                <input type="checkbox" checked={s.ch > 6 || s.chk[i]} disabled={s.ch !== 6} onChange={() => act("chk:" + i)} />
                <span>{en}</span>
              </label>
            ))}
          </div>
        </>
      )}
      {s.ch <= 2 && (
        <div style={{ marginTop: 14 }}>
          <DangerCards focus="ask" title="Counselling with the Let's Talk cards"
            sub="At her first visits Didier goes through the cards with Mado and Pascal: Ask & Explain first, so they say in their own words what each sign means and who they would tell." />
        </div>
      )}
      {s.ch >= 8 && <div className="loop">✓ Outcome received from Vanga. The referral loop is closed.</div>}
    </section>
  );
}
