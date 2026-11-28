import { useEffect, useReducer, useState } from "react";
import { CH, canNext, initial, reducer, nextStep } from "./journey.js";
import Route from "./components/Route.jsx";
import Story from "./components/Story.jsx";
import Phone from "./components/Phone.jsx";
import Passport from "./components/Passport.jsx";
import Feed from "./components/Feed.jsx";
import FeelCurve from "./components/FeelCurve.jsx";
import Persona from "./components/Persona.jsx";
import Gateway from "./components/Gateway.jsx";
import Pathway from "./components/Pathway.jsx";
import { ContactPhone, ContactPanel } from "./components/Contact.jsx";
import { HCPhone, HCPanel } from "./components/HealthCentre.jsx";
import { newAssistant } from "./components/Assistant.jsx";
import Training from "./components/Training.jsx";
import { HOT, heatOpener, ironQuestion, nutritionOpener } from "./assistant.js";
import { NETWORK, MAP_KEY } from "./content.js";
import NetworkMap from "./components/NetworkMap.jsx";

const VIEWS = [
  ["mado", "Mado", "Live Mado's pregnancy through the one phone she uses, from her first visit at week 14 to home with her son. Answer for her when the phone asks."],
  ["contact", "Care network", "The same journey for the people around Mado: her household, the village helpers who each have one job, and the health workers. Basic phones, no data, and only what each person needs to know."],
  ["hc", "Mbila HC12", "The same journey from Mbila Health Centre, the intermediate step: nurse Didier's SMS phone, his register, the triage engine and the referral."],
  ["vanga", "Vanga Hospital", "The same journey as Vanga Hospital sees it: her record, the alert, the team paged before she arrives, and the ward."],
  ["training", "Training", "How MamaFil training works: a three-level cascade. Vanga clinicians train health-centre nurses, nurses train community leaders, and leaders teach families. Every level is short, practical and built on the Let's Talk cards."],
];

export default function App() {
  const [s, dispatch] = useReducer(reducer, undefined, initial);
  const [view, setViewRaw] = useState("mado");
  const [person, setPerson] = useState("pascal");
  const setView = (v) => { setViewRaw(v); if (v === "contact" && view !== "contact") setPerson("pascal"); };
  const mapId = Object.keys(MAP_KEY).find((k) => MAP_KEY[k] === person);
  const pickNode = (id) => {
    if (id === "0") return setViewRaw("mado");
    if (id === "D") return setViewRaw("hc");
    if (id === "V") return setViewRaw("vanga");
    setPerson(MAP_KEY[id]); setViewRaw("contact");
  };
  const [assistant, setAssistant] = useState(newAssistant);
  const [temp, setTemp] = useState(36);
  // Proactive check on hot days: the phone asks about water once per step, even offline.
  // Proactive check-ups, once per step, on the phone itself (offline): water on hot days, then
  // meals and iron. Not during the emergency steps (6 to 8).
  useEffect(() => {
    if (s.ch < 1 || (s.ch >= 5 && s.ch <= 7)) return;
    setAssistant((x) => {
      const add = [];
      const asked = { ...x.asked };
      if (temp >= HOT && !asked[s.ch]) { asked[s.ch] = true; add.push(heatOpener(temp)); }
      if (!asked["n" + s.ch]) { asked["n" + s.ch] = true; add.push(nutritionOpener(x, s.ch >= 8), ironQuestion()); }
      return add.length ? { ...x, asked, msgs: [...x.msgs, ...add], food: add.some((m) => m.who === "nutri") ? [] : x.food, iron: add.some((m) => m.who === "nutri") ? null : x.iron } : x;
    });
  }, [temp, s.ch]);
  const step = CH[s.ch];
  const gated = step.gate && !step.gate(s);
  const act = (a) => dispatch({ type: "act", a });
  const go = (n) => { dispatch({ type: "go", n }); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const lede = VIEWS.find((v) => v[0] === view)[2];
  const ownsAction = view === "mado" || (s.ch === 7 && ((view === "contact" && person === "pascal") || view === "vanga"));

  let device, panel;
  if (view === "mado") {
    device = <Phone s={s} dispatch={dispatch} assistant={assistant} setAssistant={setAssistant} temp={temp} />;
    panel = s.ch === 1 ? <><NetworkMap s={s} selected="0" onPick={pickNode} /><Persona open={false} /></> : <Persona open={s.ch === 0} />;
  } else if (view === "contact") {
    device = <ContactPhone s={s} act={act} person={person} />;
    panel = <><NetworkMap s={s} selected={mapId} onPick={pickNode} /><ContactPanel s={s} person={person} /></>;
  } else if (view === "hc") { device = <HCPhone s={s} />; panel = <><HCPanel s={s} act={act} /><NetworkMap s={s} selected="0" onPick={pickNode} /></>; }
  else { device = <Gateway s={s} act={act} />; panel = <><NetworkMap s={s} selected="0" onPick={pickNode} /><Pathway s={s} onStep={() => act("ward")} /></>; }

  return (
    <div className={`wrap v-${view}`}>
      <div className="head">
        <div>
          <div className="brand">MamaFil <i aria-hidden="true" /></div>
          <h1>{view === "training" ? "How MamaFil training works" : "Mado's journey to Vanga"}</h1>
          <p>{lede}</p>
        </div>
        <div className="headctl">
          <div className="seg" role="tablist" aria-label="Perspective">
            {VIEWS.map(([id, name]) => (
              <button key={id} role="tab" aria-selected={view === id} className={view === id ? "on" : ""} onClick={() => setView(id)}>{name}</button>
            ))}
          </div>
          {view === "contact" && (
            <label className="who-pick">Who in her network
              <select value={person} onChange={(e) => setPerson(e.target.value)}>
                {Object.entries(NETWORK).map(([id, p]) => <option key={id} value={id}>{p.label}</option>)}
              </select>
            </label>
          )}
        </div>
      </div>

      {view === "training" ? (
        <Training onPractise={(v) => { setView(v); go(0); }} />
      ) : (<>
      <Route s={s} onGo={go} />
      {view === "mado" && <FeelCurve s={s} />}

      <div className="grid">
        <div className="left">
          <Story s={s} view={view} person={person} gated={gated} onGo={go} onRestart={() => { dispatch({ type: "restart" }); setAssistant(newAssistant()); }} onView={setView} />
          {panel}
          <Passport s={s} />
        </div>
        <div className="phcol">
          {device}
          {view === "mado" && (
            <div className="sim">
              <label htmlFor="temp">Simulation · today's weather in Nkondo: <b>{temp}°C</b>{temp >= HOT ? " (hot: the phone checks her water)" : ""}</label>
              <input id="temp" type="range" min="22" max="40" value={temp} onChange={(e) => setTemp(+e.target.value)} />
              <span className="small">Signal: {s.online ? "online, AI replies" : "offline, the phone's own advice"}. Toggle it on the phone.</span>
            </div>
          )}
          <div className="under">
            <button disabled={!canNext(s)} onClick={() => go(nextStep(s.ch))}>
              {nextStep(s.ch) === undefined ? "End of journey" : !gated ? "Next step" : ownsAction ? "Finish this step on the phone" : `Waiting for ${s.ch === 5 ? "Mado's answers" : "the family's call"}`}
            </button>
          </div>
        </div>
        <Feed s={s} />
      </div>
      </>)}

      <p className="note">
        Mado, her family, Nkondo and Mbila Health Centre are fictional, as are the other names on the HC12 register. SMS codes, triage rules, questions, timings and monthly figures are illustrative and would be set with Vanga's clinicians. Feelings are inferred from the scenario. Nothing is sent from this app. MamaFil: one thread linking mother, community and Vanga.
      </p>
    </div>
  );
}
