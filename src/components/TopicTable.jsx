import { Link } from "react-router-dom";
import { useApp } from "../store";
import { AddedTag, LevelTag, NodeChip } from "./Bits";

export default function TopicTable({ topics, showNode }) {
  const { content, nodeById, isDone, setDone } = useApp();
  return (
    <table className="topics">
      <thead><tr><th style={{ width: 52 }}>Done</th><th>Topic</th><th style={{ width: 100 }}>Level</th><th className="hide-sm">{showNode ? "Node" : "Has"}</th></tr></thead>
      <tbody>
        {topics.map(t => {
          const c = content[t.id];
          const has = c ? [c.quiz && "quiz", c.questions && "interview", c.exercise && "exercise"].filter(Boolean).join(" · ") : "outline";
          return (
            <tr key={t.id} className={isDone(t.id) ? "done" : ""}>
              <td><input type="checkbox" className="tick" checked={isDone(t.id)} onChange={e => setDone(t.id, e.target.checked)} aria-label={`Mark ${t.title} done`} /></td>
              <td className="title"><Link to={`/topic/${t.id}`}>{t.title}</Link> {t.added && <AddedTag />}</td>
              <td><LevelTag level={t.level} /></td>
              <td className="hide-sm">{showNode ? <NodeChip node={nodeById[t.node]} /> : <span className="dot">{has}</span>}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
