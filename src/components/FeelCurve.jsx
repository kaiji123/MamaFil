import { FEEL } from "../content.js";
import { CORE } from "../journey.js";

// "How Mado feels" across the 12 steps, drawn up to the current one.
export default function FeelCurve({ s }) {
  const F = CORE.map((i) => FEEL[i]), cur = CORE.indexOf(s.ch);
  const n = F.length, x = (i) => (i / (n - 1)) * 100, y = (v) => 8 + (1 - v) * 64;
  const pts = F.slice(0, cur + 1).map(([v], i) => `${x(i)},${y(v)}`).join(" ");
  return (
    <div className="feel" aria-label={`How Mado feels: ${FEEL[s.ch][1]}`}>
      <div className="feel-h"><b>How Mado feels</b><span>Inferred from the scenario. Higher is more at ease.</span></div>
      <div className="feel-plot">
        <svg viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" x2="100" y1={y(0.5)} y2={y(0.5)} className="mid" />
          <polyline points={pts} className="ln" />
        </svg>
        {F.map(([v], i) => (
          <i key={i} className={"pt" + (i > cur ? " later" : "") + (i === cur ? " now" : "") + (v < 0.45 ? " low" : "")}
            style={{ left: `${x(i)}%`, top: `${(y(v) / 80) * 100}%` }} />
        ))}
      </div>
    </div>
  );
}
