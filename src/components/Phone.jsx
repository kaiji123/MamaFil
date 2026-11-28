import { useEffect, useRef, useState } from "react";
import Assistant from "./Assistant.jsx";
import { CH, CALL_STEP, SIGNS, YN } from "../journey.js";
import { ALERT_SIGNS, SIGN_SHORT_EN } from "../cards.js";

export function CallScreen({ call, act }) {
  return (
    <div className="call">
      <div className="av">2020</div>
      <div className="nm">VANGA</div>
      {call.st === "ring" && (
        <>
          <div className="say">Incoming call<div className="en">Pascal flashed the free number. Vanga calls back.</div></div>
          <div className="keys"><button className="go wide" onClick={() => act("call:ans")}>Answer</button></div>
        </>
      )}
      {call.st === "menu" && (
        <>
          <div className="say">“Vanga maternity. Are you coming with patient 0457? Press 1 if you are on the way.”</div>
          <div className="keys">
            <button className="go" onClick={() => act("call:1")}>1 · On the way</button>
            <button onClick={() => act("call:2")}>2 · Not yet</button>
          </div>
        </>
      )}
      {call.st === "done" && (
        <>
          <div className="say">{call.yes ? "“Thank you. The team is waiting. Expected around 05:00.”" : "“OK. Leave as soon as you can.”"}</div>
          <div style={{ color: "#9fb0ba" }}>Call ended · 0:38</div>
        </>
      )}
    </div>
  );
}

function Outbox({ s, act }) {
  const o = s.outbox;
  const n = s.msgs.slice(o.from).filter((m) => m.dir === "out").length;
  return (
    <div className="ctrl">
      <div className="outbox wide">
        <b>{o.queued ? "No signal · SMS waiting" : "SMS ready"} · {n} answers</b>
        <div className="en">{o.queued ? "No signal. The SMS go out by themselves when the signal returns." : "Saved on the phone. Press send to deliver them all."}</div>
        {o.yes.length > 0 && o.kind !== "post" && <div className="osigns">Signs: {o.yes.map((x) => SIGNS[x - 1][1]).join(", ")}</div>}
      </div>
      <button className="send wide" disabled={o.queued} onClick={() => act("send")}>
        {o.queued ? "◷ Waiting for signal" : "Send the SMS"}<div className="en">{o.queued ? "Queued" : "Send to Pascal, Thérèse, Didier and Vanga"}</div>
      </button>
    </div>
  );
}

// A basic phone's number keys. Multi-select keys toggle into the SMS draft; single keys send at once.
function Keypad({ keys, sel, onKey, zero }) {
  return (
    <div className="keypad">
      {keys.map(([num, label], i) => (
        <button key={i} type="button" className={"k" + (sel && sel.includes(i + 1) ? " on" : "")} aria-pressed={sel ? sel.includes(i + 1) : undefined} onClick={() => onKey(i + 1)}>
          <b>{num}</b><span>{label}</span>
        </button>
      ))}
      {zero}
    </div>
  );
}

function Controls({ s, act, dispatch }) {
  if (s.outbox) return <Outbox s={s} act={act} />;
  const f = s.form;
  const toggle = (n) => dispatch({ type: "toggleSign", n });
  if (f) {
    const q = f.qs[f.i];
    if (q.multi) {
      const ids = q.ids || q.opts.map((_, i) => i + 1);
      return (
        <div className="ctrl">
          <div className="draft">&gt; 0457 {s.sel.length ? s.sel.map((n) => ids[n - 1]).join(" ") : <span className="cur">_</span>}</div>
          <Keypad keys={ids.map((id, i) => [id, q.short[i]])} sel={s.sel} onKey={toggle}
            zero={<button type="button" className="k zero" onClick={() => act("m:")}><b>0</b><span>{q.none[1].toLowerCase()}</span></button>} />
          <button className="send wide" disabled={!s.sel.length} onClick={() => act("m:" + s.sel.join(","))}>Send SMS<div className="en">or press 0 for none</div></button>
        </div>
      );
    }
    return (
      <div className="ctrl">
        <div className="draft">Reply with one digit <span className="en">{f.i + 1}/{f.qs.length}</span></div>
        <Keypad keys={q.opts.map((o, k) => [k + 1, o[1]])} onKey={(n) => act("a:" + (n - 1))} />
      </div>
    );
  }
  if (s.ds === 1)
    return (
      <div className="ctrl">
        <button className="alarm wide" onClick={() => dispatch({ type: "dangerButton" })}>
          ALERT 0457 · danger sign<div className="en">Send a danger alert</div>
        </button>
      </div>
    );
  if (s.ds === 2)
    return (
      <div className="ctrl">
        <div className="draft">&gt; ALERT 0457 {s.sel.length ? s.sel.join(" ") : <span className="cur">_</span>}</div>
        <Keypad keys={ALERT_SIGNS.map((n) => [n, SIGN_SHORT_EN[n]])} sel={s.sel.map((n) => ALERT_SIGNS.indexOf(n) + 1)} onKey={(i) => toggle(ALERT_SIGNS[i - 1])} />
        <button className="alarm wide" disabled={!s.sel.length} onClick={() => act("signs:" + s.sel.join(","))}>Send the alert<div className="en">to her whole network</div></button>
      </div>
    );
  return null;
}

export default function Phone({ s, dispatch, assistant, setAssistant, temp }) {
  const act = (a) => dispatch({ type: "act", a });
  const [tab, setTab] = useState("passport");
  const thread = useRef(null);
  useEffect(() => { if (thread.current) thread.current.scrollTop = thread.current.scrollHeight; }, [s.msgs.length, s.ch]);

  if (s.call && s.ch === CALL_STEP)
    return (
      <div className="phone">
        <div className="who"><b>Pascal's phone</b><br />On the motorbike with Mado</div>
        <div className="wa"><CallScreen call={s.call} act={act} /></div>
      </div>
    );

  const c = CH[s.ch];
  const after = s.ch >= 8, done = s.ch >= CH.length - 1;
  return (
    <div className="phone">
      <div className="who"><b>Mado</b><br />{s.ch === 0 ? "No phone of her own · not yet linked" : "No phone of her own · answers by SMS on Esther's phone"}</div>
      <div className="wa">
        <div className="top">
          <span>SMS › 2020<small>Passport 0457 · Esther's phone</small></span>
          <button className={"net" + (s.online ? " on" : "")} onClick={() => act("net:" + (s.online ? "0" : "1"))} aria-pressed={s.online}
            title="Toggle the phone's signal">{s.online ? "▮▮▮ Signal" : "✕ No signal"}</button>
        </div>
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected={tab === "passport"} className={tab === "passport" ? "on" : ""} onClick={() => setTab("passport")}>2020 · Passport</button>
          <button role="tab" aria-selected={tab === "ai"} className={tab === "ai" ? "on" : ""} onClick={() => setTab("ai")}>✦ Advice{tab !== "ai" && assistant.msgs.at(-1)?.quick ? <i className="badge" aria-label="new" /> : null}</button>
        </div>
        {tab === "ai" ? (
          <Assistant s={s} a={assistant} setA={setAssistant} temp={temp} dispatch={dispatch} onOpenPassport={() => setTab("passport")} />
        ) : (<>
        <div className="plan">
          {after ? (
            <><b>Mado + B1 · passport 0457</b><br />{done ? "Follow-up complete" : "HC12 visit on day 10 · Thérèse visits day 8"}</>
          ) : (
            <><b>My plan · passport 0457</b><br />Week {c.wk} · birth at Vanga, leave at 37 weeks · transport: {s.transport ? "neighbour's motorbike" : "not yet arranged"}
              </>
          )}
        </div>
        <div className="thread" ref={thread}>
          {s.msgs.length === 0 && (
            <div className="empty">No messages yet.<div className="en">Mado has no phone. Her SMS will come to Esther's phone once her network is set up.</div></div>
          )}
          {s.msgs.map((m, i) => (
            <div key={i} className={`msg ${m.dir}${m.cls ? " " + m.cls : ""}${m.ch === s.ch && m.dir !== "sys" ? " cur" : ""}`}>
              {m.fr}
              {m.en && <div className="en">{m.en}</div>}
              {m.dir !== "sys" && <time>{m.t}{m.dir === "out" ? (m.pending ? " · ◷ waiting" : " · ✓ sent") : ""}</time>}
            </div>
          ))}
        </div>
        <Controls s={s} act={act} dispatch={dispatch} />
        </>)}
      </div>
    </div>
  );
}
