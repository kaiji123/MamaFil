export default function Feed({ s }) {
  const items = [...s.feed].reverse();
  return (
    <section className="feed feedcol" aria-label="Messages to the rest of the network">
      <h3>Meanwhile, on the network</h3>
      <p className="sub">What Pascal, Maman Thérèse, Didier and Vanga receive. Newest first.</p>
      <ul className="fl">
        {items.length === 0 && <li className="muted">Nothing yet.</li>}
        {items.map((f, i) => (
          <li key={items.length - i} className={f.ch === s.ch ? "" : "old"}>
            <div className="w">{f.who}<span>{f.t}</span></div>
            <div className={"sms" + (f.out ? " o" : "")}>{f.fr}</div>
            <div className="en">{f.en}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
