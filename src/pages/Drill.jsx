import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../store";
import { Paras, Rich } from "../lib";
import { LevelTag } from "../components/Bits";

export default function Drill() {
  const { topics, content, isDone, progress, setDrill } = useApp();
  const [round, setRound] = useState(0);
  const pool = useMemo(() => topics.flatMap(t => (content[t.id]?.questions || []).map((q, k) => ({ t, q, key: `${t.id}#${k}` }))), [topics, content]);
  const mine = pool.filter(p => isDone(p.t.id));
  const use = mine.length ? mine : pool;
  const pick = useMemo(() => {
    const weighted = use.flatMap(p => (progress.drill[p.key] === "review" ? [p, p, p] : [p]));
    return weighted[Math.floor(Math.random() * weighted.length)];
  }, [round, use.length]); // eslint-disable-line react-hooks/exhaustive-deps
  const vals = Object.values(progress.drill);
  if (!pick) return <><h1>Interview drill</h1><p className="sub">No questions yet.</p></>;
  const answer = v => { if (v !== "skip") setDrill(pick.key, v); setRound(r => r + 1); };
  return (
    <>
      <h1>Interview drill</h1>
      <p className="sub">{mine.length ? "Questions from topics you've ticked off." : "Tick off topics to drill only those. For now, questions come from every finished page."} Ones you mark "review again" come up more often. Knew it: {vals.filter(v => v === "knew").length} · Review again: {vals.filter(v => v === "review").length}</p>
      <div className="card" key={round}>
        <div className="crumbs"><Link to={`/topic/${pick.t.id}`}>{pick.t.title}</Link> · <LevelTag level={pick.t.level} /></div>
        <Rich as="p" className="drill-q" text={pick.q.q} />
        <details className="qa"><summary>Show a model answer</summary><Paras text={pick.q.a} /></details>
        <div className="actions">
          <button className="btn primary" onClick={() => answer("knew")}>Knew it</button>
          <button className="btn" onClick={() => answer("review")}>Review again</button>
          <button className="btn" onClick={() => answer("skip")}>Skip</button>
        </div>
      </div>
    </>
  );
}
