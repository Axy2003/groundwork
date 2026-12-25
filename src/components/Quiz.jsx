import { useState } from "react";
import { Rich } from "../lib";

export default function Quiz({ quiz }) {
  const [picked, setPicked] = useState(null);
  return (
    <div className="section card quiz">
      <h2 style={{ marginTop: 0 }}>Quick check</h2>
      <p><Rich as="strong" text={quiz.q} /></p>
      {quiz.options.map((o, k) => {
        const cls = picked === null ? "" : k === quiz.answer ? " right" : k === picked ? " wrong" : "";
        return <button key={k} className={`btn opt${cls}`} onClick={() => setPicked(k)}><Rich text={o} /></button>;
      })}
      {picked !== null && <p className="why">{picked === quiz.answer ? "Right. " : "Not quite. "}<Rich text={quiz.why || ""} /></p>}
    </div>
  );
}
