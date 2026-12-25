import { useEffect, useRef } from "react";

// Mermaid is large, so it loads from a CDN only on pages that have a diagram.
let loader;
const loadMermaid = () => (loader ||= import(/* @vite-ignore */ "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs").then(m => m.default));
let seq = 0;

export default function Mermaid({ code }) {
  const ref = useRef(null);
  useEffect(() => {
    let alive = true;
    loadMermaid().then(async m => {
      m.initialize({ startOnLoad: false, theme: document.documentElement.dataset.theme === "dark" ? "dark" : "neutral" });
      const { svg } = await m.render(`mmd-${++seq}`, code);
      if (alive && ref.current) ref.current.innerHTML = svg;
    }).catch(() => { if (alive && ref.current) ref.current.textContent = code; });
    return () => { alive = false; };
  }, [code]);
  return <div className="card mermaid" ref={ref}><pre style={{ textAlign: "left" }}>{code}</pre></div>;
}
