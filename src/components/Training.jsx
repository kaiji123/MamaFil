import { TRAINING, KEEP_GOING } from "../content.js";
import DangerCards from "./DangerCards.jsx";

// How MamaFil training works: a three-level cascade, each level ending with Mado's scenario.
export default function Training({ onPractise }) {
  return (
    <div className="training">
      <div className="cascade">
        {TRAINING.map((t, i) => (
          <div key={t.n}>
            {i > 0 && <div className="flow">{i === 1 ? "nurses train" : "leaders teach"} ↓</div>}
            <section className={"level " + t.tone}>
              <header>
                <span className="num">{t.n}</span>
                <div className="lh"><h3>{t.who}</h3><p>{t.sub}</p></div>
                <div className="lw"><span className="pill2">{t.when}</span><small>{t.lead}</small></div>
              </header>
              <div className="lb">
                {typeof t.learn[0] === "string" ? (
                  <><div className="cap2">What they learn</div><ul className="two">{t.learn.map((x) => <li key={x}>{x}</li>)}</ul></>
                ) : (
                  <div className="three">{t.learn.map(([h, p]) => <div key={h}><b>{h}</b><p>{p}</p></div>)}</div>
                )}
                <button className="practise" onClick={() => onPractise(t.view)}>▶ {t.practise}</button>
              </div>
            </section>
          </div>
        ))}
      </div>
      <h2 className="kh">Keeping it going</h2>
      <div className="keep">{KEEP_GOING.map(([h, p]) => <div key={h}><b>{h}</b><p>{p}</p></div>)}</div>
      <div className="scenario"><b>Every level ends with Mado's scenario.</b> Trainees talk through what they would do at each step, from her first visit to the night she reaches Vanga. The buttons above open the simulator at step 1 in that role.</div>
      <div className="panel" style={{ marginTop: 18 }}>
        <DangerCards focus="ask" title="The Let's Talk cards" sub="The material every level is built on. Leaders run each card in three parts: ask and explain, act, companion role." />
      </div>
      <p className="note">Session lengths are suggested, to be agreed with Vanga Hospital.</p>
    </div>
  );
}
