import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "../store";
import { Paras, Rich } from "../lib";
import { AddedTag, LevelTag } from "../components/Bits";
import Mermaid from "../components/Mermaid";
import Quiz from "../components/Quiz";
import NotFound from "./NotFound";

const Section = ({ title, children, className = "section" }) => <div className={className}><h2>{title}</h2>{children}</div>;
const List = ({ items }) => <ul>{items.map((x, i) => <Rich key={i} as="li" text={x} />)}</ul>;

export default function TopicPage() {
  const { id } = useParams();
  const { topicById, nodeById, topics, content, isDone, setDone, progress, setNote, setLast, nodeProgress } = useApp();
  const t = topicById[id];
  useEffect(() => { if (t) setLast(id); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!t) return <NotFound />;
  const n = nodeById[t.node], c = content[id];
  const i = topics.indexOf(t), prev = topics[i - 1], next = topics[i + 1];
  return (
    <>
      <div className="crumbs"><Link to="/">Roadmap</Link> / <Link to={`/node/${n.id}`}>{n.title}</Link></div>
      <div className="topic-head"><h1>{t.title}</h1><LevelTag level={t.level} />{t.added && <AddedTag />}</div>

      {!c && <p className="soon">This page is an outline for now. Its full write-up, quiz and exercise come in a later content batch. You can still tick it off once you've studied it.</p>}
      {c?.hook && <Rich as="p" className="hook" text={c.hook} />}
      {c?.summary && <Section title="In one paragraph"><Paras text={c.summary} /></Section>}
      {c?.concepts && <Section title="Key concepts"><List items={c.concepts} /></Section>}
      {c?.diagram && <Section title="Diagram"><Mermaid code={c.diagram} /></Section>}
      {c?.example && <Section title="Worked example">{c.example.text && <Paras text={c.example.text} />}{c.example.code && <pre><code>{c.example.code}</code></pre>}</Section>}
      {c?.pitfalls && <Section title="Trade-offs and common mistakes"><List items={c.pitfalls} /></Section>}
      {c?.quiz && <Quiz key={id} quiz={c.quiz} />}
      {c?.questions && (
        <Section title="Interview questions">
          {c.questions.map((q, k) => <details key={k} className="qa"><Rich as="summary" text={q.q} /><Paras text={q.a} /></details>)}
        </Section>
      )}
      {c?.exercise && (
        <Section title="🛠 Hands-on (Python)" className="section card exercise">
          <Paras text={c.exercise.task} />
          {c.exercise.criteria && <><p><strong>Done when:</strong></p><List items={c.exercise.criteria} /></>}
        </Section>
      )}
      {c?.reading && <Section title="Further reading"><ul>{c.reading.map(r => <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a></li>)}</ul></Section>}

      <Section title="My notes">
        <textarea className="notes" placeholder="Your own notes, saved in this browser" value={progress.notes[id] || ""} onChange={e => setNote(id, e.target.value)} />
      </Section>
      <div className="card done-row">
        <label style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: 600 }}>
          <input type="checkbox" className="tick" checked={isDone(id)} onChange={e => setDone(id, e.target.checked)} /> I've got this
        </label>
        <span className="sub">{nodeProgress(n).d} of {n.topics.length} done in {n.title}</span>
      </div>
      <div className="pager">
        {prev ? <Link className="btn" to={`/topic/${prev.id}`}>← {prev.title}</Link> : <span />}
        {next && <Link className="btn" to={`/topic/${next.id}`}>{next.title} →</Link>}
      </div>
    </>
  );
}
