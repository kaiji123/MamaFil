import { SIGNS } from "../journey.js";
import { TEAM, MONTH, WARD } from "../content.js";

const Row = ({ k, children }) => <div className="gr"><span>{k}</span><span>{children}</span></div>;

// Vanga maternity's solar-charged gateway phone, as the hospital sees Mado.
export default function Gateway({ s, act }) {
  const ch = s.ch;
  let status, tone;
  if (ch < 5) [status, tone] = ["Registered · birth planned here at 37 weeks", "amber"];
  else if (ch === 5) [status, tone] = s.flags.alert ? ["RED · expected, not confirmed", "red"] : ["Nothing yet · answers still on Mado's phone", "amber"];
  else if (ch === 6) [status, tone] = ["RED · incoming referral", "red"];
  else if (ch === 7) [status, tone] = s.call && s.call.st === "done" ? ["RED · confirmed 03:16 · arriving ~05:00", "red"] : ["RED · waiting for the family's call", "red"];
  else if (ch === 8) [status, tone] = ["Arrived 05:05 · in theatre", "red"];
  else [status, tone] = ["Discharged day 6 · followed at home", "green"];

  const bp = ch >= 6 ? "120/80 → 125/80 → 100/60 tonight" : ch >= 2 ? "120/80 → 125/80" : "120/80";
  const visits = ch >= 2 ? "Weeks 14 and 23 (missed week 20, followed up)" : "Week 14";

  return (
    <div className="phone gwphone">
      <div className="who"><b>Vanga maternity gateway</b><br />Solar-charged phone on the ward</div>
      <div className="gw">
        <div className="gw-top">SMS gateway · 2020<small>{ch < 11 ? "HC12-0457" : "Monthly report"}</small></div>
        {ch < 11 ? (
          <div className="gw-body">
            <div className={"gw-status " + tone}>● {status}</div>
            <div className="gw-card">
              <b>HC12-0457 · from Mbila HC (30 km{ch >= 6 ? ", motorbike" : ""})</b>
              <Row k="History">32 y, 5th pregnancy, 1 previous caesarean</Row>
              <Row k="Visits">{visits}</Row>
              <Row k="BP trend">{bp}</Row>
              {ch >= 1 && <Row k="Network">Pascal · Thérèse · Esther (SMS)</Row>}
              {ch >= 4 && <Row k="Transport">{s.transport ? "Neighbour's motorbike" : "Not set"}</Row>}
              {ch >= 5 && s.signs.length > 0 && <Row k="Signs">{s.signs.map((n) => SIGNS[n - 1][1]).join(", ")}</Row>}
              {ch >= 5 && s.notes.length > 0 && <Row k="From her phone">{s.notes.join(" · ")}</Row>}
              {ch >= 6 && <Row k="Now">36 weeks, labour, bleeding, constant pain, pulse 112</Row>}
              {ch >= 6 && ch <= 8 && <div className="flag">Flag: possible uterine rupture. Plan for emergency surgery and blood.</div>}
              {ch >= 8 && <Row k="Outcome">Caesarean. Mother stable. Baby HC12-0457-B1, boy, 2.3 kg</Row>}
              {ch >= 9 && <Row k="Sent back">Outcome SMS to HC12 and Maman Thérèse</Row>}
            </div>

            {ch === 7 && (!s.call || s.call.st !== "done") && (
              <div className="gw-card">
                <b>Waiting for the family to confirm</b>
                <p className="small">The team is paged only once someone confirms she is coming. In Mado's view, answer Vanga's call on Pascal's phone.</p>
                <button className="gw-btn" onClick={() => { if (s.call.st === "ring") act("call:ans"); act("call:1"); }}>Pascal presses 1 (simulate)</button>
              </div>
            )}
            {s.team && ch <= 8 && (
              <div className="gw-card">
                <b>Team paged · {s.team.filter(Boolean).length} of {TEAM.length} OK</b>
                {TEAM.map(([fr, en], i) => (
                  <div key={fr} className="team">
                    <span>{en}</span>
                    {s.team[i] ? <span className="okk">OK</span> : <button onClick={() => act("ok:" + i)}>Reply OK</button>}
                  </div>
                ))}
              </div>
            )}
            {ch === 8 && <div className="gw-card"><b>On the ward</b><p className="small">{s.ward >= WARD.length ? "Post-partum monitoring. Baby band HC12-0457-B1 issued." : `Now: ${WARD[s.ward].label}`}</p></div>}
          </div>
        ) : (
          <div className="gw-body">
            <div className="gw-status green">Vanga Health Zone · this month</div>
            <div className="tiles2">{MONTH.tiles.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
            <div className="gw-card">
              <b>Median referral to arrival</b>
              {MONTH.bars.map(([hc, m]) => (
                <div key={hc} className="bar">
                  <span>{hc}</span>
                  <span className="track2"><i style={{ width: `${(m / 240) * 100}%` }} className={m > 180 ? "slow" : ""} /></span>
                  <span className="v">{Math.floor(m / 60)} h {String(m % 60).padStart(2, "0")}</span>
                </div>
              ))}
              <p className="small">HC21 and HC40 stand out: a case for a shared motorbike or a maternity waiting home. Illustrative figures.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
