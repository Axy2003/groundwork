import { useNavigate } from "react-router-dom";
import { useApp } from "../store";
import { trackVar } from "../lib";

const W = 1100, ROW = 112, BW = 168, BH = 62;

export default function RoadmapGraph() {
  const { roadmap, nodeById, nodeProgress, nodeLocked } = useApp();
  const nav = useNavigate();
  const layers = Math.max(...roadmap.nodes.map(n => n.layer)) + 1;
  const pos = Object.fromEntries(roadmap.nodes.map(n => [n.id, { x: (n.slot + 0.5) * W / n.width, y: 20 + n.layer * ROW }]));
  return (
    <div className="roadmap-wrap">
      <svg className="roadmap" viewBox={`0 0 ${W} ${layers * ROW + 20}`} role="img" aria-label="Roadmap of topics">
        {roadmap.edges.map(([a, b]) => {
          const p = pos[a], q = pos[b], y1 = p.y + BH, my = (y1 + q.y) / 2;
          return <path key={a + b} className={`edge${nodeProgress(nodeById[a]).pct === 1 ? " done" : ""}`} d={`M${p.x},${y1} C${p.x},${my} ${q.x},${my} ${q.x},${q.y}`} />;
        })}
        {roadmap.nodes.map(n => {
          const { x, y } = pos[n.id], pr = nodeProgress(n), col = trackVar(n.track);
          const title = n.title.length > 24 ? n.title.slice(0, 23) + "…" : n.title;
          const go = () => nav(`/node/${n.id}`);
          return (
            <g key={n.id} className={`node${nodeLocked(n) ? " locked" : ""}`} tabIndex={0} role="link"
               aria-label={`${n.title}, ${pr.d} of ${pr.total} done`} onClick={go} onKeyDown={e => e.key === "Enter" && go()}>
              <title>{n.title}</title>
              <rect className="box" x={x - BW / 2} y={y} width={BW} height={BH} rx="11" stroke={col} />
              <text x={x} y={y + 24} textAnchor="middle">{title}</text>
              <text className="small" x={x} y={y + 40} textAnchor="middle">{n.id} · {pr.d}/{pr.total}</text>
              <rect className="track" x={x - 60} y={y + 47} width="120" height="6" rx="3" />
              <rect x={x - 60} y={y + 47} width={120 * pr.pct} height="6" rx="3" fill={col} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
