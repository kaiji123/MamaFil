export default function Passport({ s }) {
  return (
    <>
      {s.bands && (
        <div className="bands">
          <div className="cap">Wristbands, written from the passport</div>
          <div className="band"><i /><b>HC12-0457</b><span>Mother</span></div>
          <div className="band"><i /><b>HC12-0457-B1</b><span>Baby, 2.3 kg</span></div>
        </div>
      )}
      <div className={"passport " + s.level}>
        <div className="pt">Pregnancy passport<small>page 3</small></div>
        <div className="pid">HC12-0457</div>
        <div className="who">Mado Kiese · Nkondo · G5 P4 · 1 caesarean</div>
        <span className="stamp">{s.stamp}</span>
        {s.pass.map((p, i) => (
          <div key={i} className={"r" + (p.ch === s.ch ? " new" : "")}>
            <span>{p.a}</span><span className="hand">{p.b}</span>
          </div>
        ))}
      </div>
    </>
  );
}
