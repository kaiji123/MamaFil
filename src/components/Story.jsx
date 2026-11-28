import { CH, CORE, canNext, nextStep, prevStep } from "../journey.js";
import { STAGES, STEP_STAGE, FEEL, VANGA, CONTACT, HC, NETWORK } from "../content.js";

const label = (stamp) => stamp.replace("Wk", "Week");
const TEXTS = { vanga: VANGA, contact: CONTACT, hc: HC };
export const WHERE = { mado: "", contact: " · care network", hc: " · Mbila HC12", vanga: " · Vanga Hospital" };

export default function Story({ s, view, person = "pascal", gated, onGo, onRestart, onView }) {
  const c = CH[s.ch], stage = STAGES[STEP_STAGE[s.ch]];
  const texts = view === "contact" && person !== "pascal" ? NETWORK[person].texts : TEXTS[view];
  const pp = view === "contact" ? NETWORK[person] : null;
  const v = view === "mado" ? c : pp && pp.textFor && !pp.texts ? pp.textFor(s) : texts[s.ch];
  const nx = nextStep(s.ch), pv = prevStep(s.ch), last = nx === undefined;
  let todo = view === "mado" ? c.todo : v.todo || c.todo;
  if (typeof todo === "function") todo = todo(s);
  const nextTitle = last ? "" : texts ? (view === "mado" ? CH : texts)[nx].title : "next step";
  // Steps whose action lives on someone else's phone.
  const owner = s.ch === 5 ? "mado" : s.ch === 7 ? ((view === "contact" && person === "pascal") || view === "vanga" ? null : "contact") : null;
  return (
    <article className="story" aria-live="polite">
      <div className="when">
        <span className="n">Step {CORE.indexOf(s.ch) + 1} of {CORE.length}</span>
        <span className="t">{label(c.stamp)}{view === "contact" ? " · " + NETWORK[person].name : WHERE[view]}</span>
      </div>
      <h2>{v.title}</h2>
      <p>{v.text}</p>
      {view === "mado" && <p className="feelnow">“{FEEL[s.ch][1]}”</p>}
      <div className={"todo" + (c.gate && !gated ? " ok" : "")}>
        {c.gate && !gated ? c.ok : todo}
        {gated && owner && (owner !== view || person !== "pascal") && (
          <button className="link" onClick={() => onView(owner)}>Go to {owner === "mado" ? "Mado's" : "Pascal's"} phone</button>
        )}
      </div>
      <div className="contrast">
        <div><b>Without the passport</b>{stage.gap}</div>
        <div><b>What the passport does</b>{stage.does}</div>
      </div>
      <div className="nav">
        <button disabled={pv === undefined} onClick={() => onGo(pv)}>Back</button>
        <button className="next" disabled={!canNext(s)} onClick={() => onGo(nx)}>
          {last ? "End of journey" : "Next: " + nextTitle}
        </button>
        {s.ch > 0 && <button onClick={onRestart}>Start again</button>}
      </div>
    </article>
  );
}
