import { Link, useParams } from "react-router-dom";
import { useApp } from "../store";
import { Rich } from "../lib";
import { AddedTag, Bar, NodeChip, TrackTag } from "../components/Bits";
import TopicTable from "../components/TopicTable";
import NotFound from "./NotFound";

export default function NodePage() {
  const { id } = useParams();
  const { nodeById, content, prereqs, unlocks, nodeProgress } = useApp();
  const n = nodeById[id];
  if (!n) return <NotFound />;
  const pr = nodeProgress(n), meta = content["node:" + id] || {};
  const pre = prereqs(id), next = unlocks(id);
  return (
    <>
      <div className="crumbs"><Link to="/">Roadmap</Link> / {n.track}</div>
      <div className="topic-head"><h1>{n.title}</h1><TrackTag track={n.track} />{n.added && <AddedTag />}</div>
      {meta.why && <Rich as="p" className="hook" text={meta.why} />}
      <div className="card" style={{ margin: "14px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><strong>{pr.d} of {pr.total} done</strong><span className="sub">{Math.round(pr.pct * 100)}%</span></div>
        <Bar pct={pr.pct} />
      </div>
      <div className="chips" style={{ marginBottom: 14 }}>
        {pre.length ? <><span className="sub">Needs:</span>{pre.map(p => <NodeChip key={p} node={nodeById[p]} />)}</> : <span className="sub">No prerequisites: start here anytime.</span>}
        {next.length > 0 && <><span className="sub" style={{ marginLeft: 10 }}>Unlocks:</span>{next.map(p => <NodeChip key={p} node={nodeById[p]} />)}</>}
      </div>
      <TopicTable topics={n.topics} />
      {meta.project && (
        <div className="section card exercise">
          <h2 style={{ marginTop: 0 }}>🛠 Node project: {meta.project.title}</h2>
          <Rich as="p" text={meta.project.task} />
          {meta.project.criteria && <ul>{meta.project.criteria.map((c, i) => <Rich key={i} as="li" text={c} />)}</ul>}
        </div>
      )}
    </>
  );
}
