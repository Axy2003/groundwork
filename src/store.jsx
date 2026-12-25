import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { api } from "./api";

const EMPTY = { done: {}, notes: {}, drill: {}, last: null };
const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

function buildIndex(roadmap, content) {
  const nodeById = {}, topicById = {}, topics = [];
  for (const n of roadmap.nodes) {
    nodeById[n.id] = n;
    n.topics.forEach((t, i) => { t.node = n.id; t.index = i; topicById[t.id] = t; topics.push(t); });
  }
  const prereqs = id => roadmap.edges.filter(e => e[1] === id).map(e => e[0]);
  const unlocks = id => roadmap.edges.filter(e => e[0] === id).map(e => e[1]);
  return { roadmap, content, nodeById, topicById, topics, prereqs, unlocks };
}

export function AppProvider({ children }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(EMPTY);
  const [toast, setToast] = useState(null);
  const loaded = useRef(false);

  useEffect(() => {
    Promise.all([api.getRoadmap(), api.getContent(), api.loadProgress()])
      .then(([r, c, p]) => { setData(buildIndex(r, c)); if (p) setProgress({ ...EMPTY, ...p }); loaded.current = true; })
      .catch(setError);
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    const t = setTimeout(() => api.saveProgress(progress).catch(() => {}), 250);
    return () => clearTimeout(t);
  }, [progress]);

  const value = useMemo(() => {
    if (!data) return null;
    const isDone = id => Boolean(progress.done[id]);
    const nodeProgress = n => {
      const d = n.topics.filter(t => progress.done[t.id]).length;
      return { d, total: n.topics.length, pct: n.topics.length ? d / n.topics.length : 0 };
    };
    const nodeLocked = n => data.prereqs(n.id).some(p => nodeProgress(data.nodeById[p]).pct < 0.7);
    const notify = msg => { setToast(msg); setTimeout(() => setToast(null), 2600); };
    const setDone = (id, val) => setProgress(p => {
      const node = data.nodeById[data.topicById[id].node];
      const done = { ...p.done };
      if (val) done[id] = Date.now(); else delete done[id];
      const before = node.topics.every(t => p.done[t.id]), after = node.topics.every(t => done[t.id]);
      if (!before && after) notify(`Node complete: ${node.title} 🎉`);
      return { ...p, done, last: id };
    });
    const setNote = (id, text) => setProgress(p => {
      const notes = { ...p.notes };
      if (text.trim()) notes[id] = text; else delete notes[id];
      return { ...p, notes };
    });
    const setDrill = (key, v) => setProgress(p => ({ ...p, drill: { ...p.drill, [key]: v } }));
    const setLast = id => setProgress(p => (p.last === id ? p : { ...p, last: id }));
    const replace = next => setProgress({ ...EMPTY, ...next });
    const reset = () => setProgress(EMPTY);
    return { ...data, progress, isDone, nodeProgress, nodeLocked, setDone, setNote, setDrill, setLast, replace, reset, notify };
  }, [data, progress]);

  if (error) return <main><h1>Couldn't load the roadmap</h1><p className="sub">{String(error.message || error)}</p></main>;
  if (!value) return <main><p className="sub">Loading…</p></main>;
  return <Ctx.Provider value={value}>{children}{toast && <div className="toast">{toast}</div>}</Ctx.Provider>;
}
