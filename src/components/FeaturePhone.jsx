import { useEffect, useRef } from "react";

// A basic phone's SMS inbox, built from the network messages addressed to or sent by one person.
export default function FeaturePhone({ s, name, sub, whos, signal = "▮▯▯", children }) {
  const items = s.feed.filter((f) => whos.includes(f.who));
  const ref = useRef(null);
  useEffect(() => { if (ref.current) ref.current.scrollTop = ref.current.scrollHeight; }, [items.length, s.ch]);
  return (
    <div className="phone fphone">
      <div className="who"><b>{name}</b><br />{sub}</div>
      <div className="lcdscreen">
        <div className="bar"><span>SMS › 2020</span><span>{signal}</span></div>
        <div className="lthread" ref={ref}>
          {items.length === 0 && <div className="lempty">No messages yet</div>}
          {items.map((f, i) => (
            <div key={i} className={"lm " + (f.out ? "o" : "i") + (f.ch === s.ch ? " cur" : "")}>
              {f.fr}
              <div className="en">{f.en}</div>
              <time>{f.t}</time>
            </div>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}
