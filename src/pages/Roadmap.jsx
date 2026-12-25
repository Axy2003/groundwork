import { Link } from "react-router-dom";
import { useApp } from "../store";
import { trackVar } from "../lib";
import RoadmapGraph from "../components/RoadmapGraph";

export default function Roadmap() {
  const { roadmap, topics, nodeById, isDone, nodeLocked, progress } = useApp();
  const tracks = [...new Set(roadmap.nodes.map(n => n.track))];
  const next = topics.find(t => !isDone(t.id) && !nodeLocked(nodeById[t.node]));
  return (
    <>
      <div className="hero">
        <div>
          <h1>From RAG to agents, with the evals to prove it</h1>
          <p className="sub">{roadmap.nodes.length} nodes · {topics.length} topics. Tick topics off as you go. Faded nodes are waiting on their prerequisites, but you can open any of them.</p>
          <div className="legend">{tracks.map(t => <span key={t}><i style={{ background: trackVar(t) }} />{t}</span>)}</div>
        </div>
        {next && <Link className="btn primary" to={`/topic/${next.id}`}>{progress.last ? "Continue" : "Start"}: {next.title}</Link>}
      </div>
      <RoadmapGraph />
    </>
  );
}
