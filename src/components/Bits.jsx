import { Link } from "react-router-dom";
import { LEVELS, trackVar } from "../lib";

export const LevelTag = ({ level }) => <span className={`tag ${level}`}>{LEVELS[level]}</span>;
export const AddedTag = () => <span className="tag added" title="Industry topic added beyond the base syllabus">added</span>;
export const TrackTag = ({ track }) => <span className="tag track" style={{ background: trackVar(track) }}>{track}</span>;
export const Bar = ({ pct }) => <div className="bar"><span style={{ width: `${Math.round(pct * 100)}%` }} /></div>;
export const NodeChip = ({ node, extra }) => <Link className="chip" to={`/node/${node.id}`}>{node.title}{extra}</Link>;
