import { useEffect, useRef, useState } from "react";
import { SIGNS } from "../journey.js";
import { act } from "../cards.js";
import { FOODS, GROUPS, HOT, buildContext, detectDanger, groupsOf, nutritionDays, offlineFoodReply, offlineIronReply, offlineWaterReply } from "../assistant.js";

export const newAssistant = () => ({ msgs: [{ who: "bot", fr: "Hello Mado. I'm the Passport assistant. Write to me about water, meals or how you feel.", local: true }], water: null, food: [], asked: {}, queue: [] });

const foodEn = (f) => (FOODS.find((x) => x[0] === f) || [f, f])[1];

export default function Assistant({ s, a, setA, temp, dispatch, onOpenPassport }) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [showFood, setShowFood] = useState(false);
  const ref = useRef(null);
  const push = (...ms) => setA((x) => ({ ...x, msgs: [...x.msgs, ...ms] }));

  useEffect(() => { if (ref.current) ref.current.scrollTop = ref.current.scrollHeight; }, [a.msgs.length, busy]);

  // Ask the AI. Falls back to the phone's own advice when offline or when the AI isn't available.
  async function ask(transcriptMsgs, fallback) {
    if (!s.online) {
      if (fallback) push({ who: "bot", ...fallback, local: true });
      push({ who: "sys", fr: "Offline: advice from the phone. The assistant will follow up when the signal returns." });
      setA((x) => ({ ...x, queue: [...x.queue, transcriptMsgs.at(-1)] }));
      return;
    }
    setBusy(true);
    try {
      const transcript = transcriptMsgs.map((m) => ({ who: m.who, text: m.en ?? m.fr })).filter((m) => m.who !== "sys" && m.text).slice(-12);
      const r = await fetch("/api/assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ context: buildContext(s, a, temp), transcript }) });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "error");
      push({ who: "bot", fr: data.reply_en, quick: data.quick_replies, ai: true }, ...(data.danger_signs.length ? [{ who: "danger", signs: data.danger_signs }] : []));
    } catch (e) {
      const why = e.message === "no_api_key" ? "AI not configured (no API key)" : "AI unavailable";
      if (fallback) push({ who: "bot", ...fallback, local: true });
      push({ who: "sys", fr: `${why}: advice from the phone.` });
    } finally { setBusy(false); }
  }

  // When signal returns, send what was asked offline in one go.
  useEffect(() => {
    if (s.online && a.queue.length && !busy) {
      setA((x) => ({ ...x, queue: [] }));
      ask(a.msgs, null);
    }
  }, [s.online]);

  function say(fr, en, extra = {}) {
    const me = { who: "me", fr, en, ...extra };
    const danger = detectDanger(fr + " " + (en || ""));
    const msgs = [...a.msgs, me, ...(danger.length ? [{ who: "danger", signs: danger }] : [])];
    setA((x) => ({ ...x, msgs, water: extra.water ?? x.water, iron: extra.iron ?? x.iron }));
    if (danger.length) return; // a danger sign goes to the alert, not to small talk
    const fallback = extra.water != null ? offlineWaterReply(extra.water, temp) : extra.iron ? offlineIronReply(extra.iron) : extra.food ? offlineFoodReply(a.food, s.ch >= 8) : { fr: "Message bien reçu. Si vous êtes inquiète, allez au centre de santé.", en: "Message received. If you are worried, go to the health centre." };
    ask(msgs, fallback);
  }

  function logFood(f) {
    if (a.food.includes(f[0])) return;
    setA((x) => ({ ...x, food: [...x.food, f[0]] }));
  }
  function mealTip() {
    setShowFood(false);
    say(`Meal advice? Today I ate: ${a.food.length ? a.food.map(foodEn).join(", ") : "nothing yet"}.`, "", { food: true });
  }

  const canAlert = s.ch === 5 && !s.form && !s.outbox && !s.flags.alert;
  return (
    <>
      <div className="weather">
        <span>{temp >= HOT ? "☀" : "⛅"} {temp}°C · Nkondo</span>
        <span>Water today: {a.water == null ? "?" : `${a.water} glasses`}</span>
      </div>
      <div className="thread" ref={ref}>
        {a.msgs.map((m, i) =>
          m.who === "danger" ? (
            <div key={i} className="msg urgent">
              This may be a danger sign: {m.signs.map((n) => SIGNS[n - 1][1]).join(", ")}. Go to the health centre now.
              <div className="actline">{act(m.signs[0])[1]}</div>
              {canAlert ? (
                <button className="inbtn" onClick={() => { dispatch({ type: "prefillSigns", signs: m.signs }); onOpenPassport(); }}>Prepare the alert</button>
              ) : (
                <div className="en">In this demo, the full alert is played at step 6.</div>
              )}
            </div>
          ) : (
            <div key={i} className={`msg ${m.who === "me" ? "out" : m.who === "sys" ? "sys" : "in"}${m.who === "nutri" ? " nutri" : ""}`}>
              {(m.who === "bot" || m.who === "nutri") && <span className="by">{m.ai ? "✦ AI assistant" : "Assistant · on the phone"}</span>}
              {m.who === "nutri" && <NutriTable a={a} />}
              {m.en && m.who !== "me" ? m.en : m.fr}
              {m.quick && i === a.msgs.length - 1 && (
                <div className="qr">
                  {m.quick.map((q, k) => (
                    <button key={k} onClick={() => (q.openFood ? setShowFood(true) : say(q.en, "", q.water != null ? { water: q.water } : q.iron ? { iron: q.iron } : {}))}>{q.en}</button>
                  ))}
                </div>
              )}
            </div>
          )
        )}
        {busy && <div className="msg in typing">✦ …</div>}
      </div>
      {showFood && (
        <div className="foodbar">
          <div className="small2">What did you eat today?</div>
          <div className="foods">{FOODS.map((f) => <button key={f[0]} className={a.food.includes(f[0]) ? "on" : ""} onClick={() => logFood(f)}>{f[1]}</button>)}</div>
          <button className="tip" onClick={mealTip}>Meal advice</button>
        </div>
      )}
      <form className="compose" onSubmit={(e) => { e.preventDefault(); if (text.trim()) { say(text.trim(), ""); setText(""); } }}>
        <button type="button" className="food" aria-label="Log food" onClick={() => setShowFood((v) => !v)}>🍲</button>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write… (water, meals, symptoms)" aria-label="Message to the assistant" />
        <button className="sendbtn" disabled={busy || !text.trim()}>➤</button>
      </form>
    </>
  );
}

// The last three days by food group, from her own logs.
function NutriTable({ a }) {
  const days = nutritionDays(a);
  return (
    <table className="nutri-t" aria-label="Food groups, last three days">
      <thead><tr><th></th>{days.map((d) => <th key={d.day}>{d.en}</th>)}</tr></thead>
      <tbody>
        {GROUPS.map(([k, fr, en]) => (
          <tr key={k}><td>{en}</td>{days.map((d) => <td key={d.day} className={groupsOf(d.foods).includes(k) ? "y" : "n"}>{groupsOf(d.foods).includes(k) ? "●" : "○"}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}
