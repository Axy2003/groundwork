import { useMemo, useState } from "react";
import { useApp } from "../store";
import { LEVELS } from "../lib";
import TopicTable from "../components/TopicTable";

export default function Topics() {
  const { roadmap, topics, nodeById, content, isDone } = useApp();
  const [f, setF] = useState({ q: "", track: "", level: "", status: "", added: false });
  const set = (k, v) => setF(s => ({ ...s, [k]: v }));
  const tracks = [...new Set(roadmap.nodes.map(n => n.track))];
  const haystack = useMemo(() => Object.fromEntries(topics.map(t =>
    [t.id, `${t.title} ${nodeById[t.node].title} ${content[t.id] ? JSON.stringify(content[t.id]) : ""}`.toLowerCase()])), [topics, content, nodeById]);
  const words = f.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const list = topics.filter(t => {
    const n = nodeById[t.node];
    if (f.track && n.track !== f.track) return false;
    if (f.level && t.level !== f.level) return false;
    if (f.status === "done" && !isDone(t.id)) return false;
    if (f.status === "todo" && isDone(t.id)) return false;
    if (f.status === "full" && !content[t.id]) return false;
    if (f.added && !t.added) return false;
    return words.every(w => haystack[t.id].includes(w));
  });
  return (
    <>
      <h1>All topics</h1>
      <p className="sub">Search titles and page text, then filter by track, level and status.</p>
      <div className="filters">
        <input type="search" placeholder="Search, e.g. HyDE, NDCG, checkpointing" value={f.q} onChange={e => set("q", e.target.value)} />
        <select value={f.track} onChange={e => set("track", e.target.value)}><option value="">All tracks</option>{tracks.map(t => <option key={t}>{t}</option>)}</select>
        <select value={f.level} onChange={e => set("level", e.target.value)}><option value="">All levels</option>{Object.entries(LEVELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <select value={f.status} onChange={e => set("status", e.target.value)}>
          <option value="">Any status</option><option value="todo">Not done</option><option value="done">Done</option><option value="full">Has full page</option>
        </select>
        <label className="sub"><input type="checkbox" checked={f.added} onChange={e => set("added", e.target.checked)} /> Added topics only</label>
      </div>
      <p className="sub">{list.length} topics</p>
      <TopicTable topics={list} showNode />
    </>
  );
}
