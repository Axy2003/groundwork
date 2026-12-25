import { useApp } from "../store";
import { Bar, NodeChip } from "../components/Bits";

export default function Plan() {
  const { roadmap, nodeById, nodeProgress } = useApp();
  return (
    <>
      <h1>Study plan</h1>
      <p className="sub">Seven phases, about 13 to 17 weeks part-time. Each phase lists its nodes with your progress.</p>
      {roadmap.phases.map((p, i) => {
        const ns = p.nodes.map(id => nodeById[id]);
        const d = ns.reduce((a, n) => a + nodeProgress(n).d, 0), tot = ns.reduce((a, n) => a + n.topics.length, 0);
        return (
          <div className="card" key={p.name} style={{ margin: "12px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
              <h2 style={{ margin: 0 }}>Phase {i}: {p.name}</h2><span className="sub">{p.time} · {d}/{tot}</span>
            </div>
            <div style={{ margin: "10px 0" }}><Bar pct={tot ? d / tot : 0} /></div>
            <div className="chips">{ns.map(n => <NodeChip key={n.id} node={n} extra={` · ${nodeProgress(n).d}/${n.topics.length}`} />)}</div>
          </div>
        );
      })}
    </>
  );
}
