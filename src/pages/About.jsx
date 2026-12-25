import { useApp } from "../store";
import { api } from "../api";
import { AddedTag } from "../components/Bits";

export default function About() {
  const { progress, replace, reset, notify } = useApp();
  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(progress, null, 1)], { type: "application/json" }));
    a.download = "groundwork-progress.json"; a.click();
  };
  const restore = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(JSON.parse).then(d => {
      if (d && typeof d.done === "object") { replace(d); notify("Progress restored"); } else notify("That file isn't a Groundwork backup");
    }).catch(() => notify("That file isn't a Groundwork backup"));
  };
  return (
    <>
      <h1>About Groundwork</h1>
      <div className="card">
        <p>Groundwork is a free roadmap for engineers moving into AI engineering. It covers retrieval-augmented generation, evaluation, GraphRAG and agents, from first principles to production.</p>
        <p>Core and Advanced topics get a full page: a hook, the idea in one paragraph, a diagram, a worked example, trade-offs, a quick check, interview questions and a Python exercise. Basic topics get a short page with the essentials and a quick check, so you can move fast through what you already know.</p>
        <p>Topics tagged <AddedTag /> go beyond the base syllabus because they come up in real AI engineering work.</p>
      </div>
      <h2>Your progress</h2>
      <div className="card">
        <p>{api.usesBackend ? "Your progress is saved to your account." : "Your progress and notes are saved only in this browser."} {Object.keys(progress.done).length} topics ticked. Download a backup to move them to another browser.</p>
        <div className="actions">
          <button className="btn primary" onClick={download}>Download backup</button>
          <label className="btn">Restore backup<input type="file" accept="application/json" hidden onChange={restore} /></label>
          <button className="btn" onClick={() => confirm("Clear all ticks, notes and drill history?") && reset()}>Reset all progress</button>
        </div>
      </div>
    </>
  );
}
