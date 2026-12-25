"""Builds data/roadmap.js from plan.md (section 3 edges + section 4 inventory)."""
import json, re, sys
from pathlib import Path

root = Path(sys.argv[1])
plan = (root / "plan.md").read_text()

TRACKS = {"F": "Foundations", "R": "RAG", "E": "Evaluation", "G": "GraphRAG", "A": "Agentic AI", "C": "Capstones"}
DIFF = {"B": "basic", "C": "core", "A": "advanced"}

def slug(s):
    s = re.sub(r"\(.*?\)", "", s.lower())
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")[:60]

# edges from the prerequisite table
edges, names = [], {}
for m in re.finditer(r"^\| ([A-Z]\d+) (.+?) \| (.+?) \|$", plan, re.M):
    nid, name, needs = m.groups()
    names[nid] = name.replace(" (+)", "").strip()
    for p in re.findall(r"[A-Z]\d+", needs):
        edges.append([p, nid])

inv = plan.split("## 4.")[1].split("## 5.")[0]
nodes, cur = {}, None
for line in inv.splitlines():
    h = re.match(r"^\*\*([A-Z]\d+) (.+?)\*\*", line)
    if h:
        cur = h.group(1)
        nodes[cur] = {"id": cur, "title": names.get(cur, h.group(2).replace(" (+)", "")),
                      "track": TRACKS[cur[0]], "added": "(+)" in h.group(2), "topics": []}
        continue
    if line.startswith("### Track 5"):
        cur = "C1"
        nodes[cur] = {"id": "C1", "title": names["C1"], "track": "Capstones", "added": True, "topics": []}
        continue
    t = re.match(r"^- ([BCA]) (.+)$", line)
    if t and cur:
        title = t.group(2).strip()
        added = "(+" in title or cur in ("C1",) or (nodes[cur]["added"] and cur.startswith("F")) or nodes[cur]["added"] and cur == "E10"
        clean = re.sub(r"\s*\(\+[^)]*\)", "", title).strip()
        nodes[cur]["topics"].append({"id": f"{cur.lower()}-{slug(clean)}", "title": clean,
                                     "level": DIFF[t.group(1)], "added": bool(added)})

# layered layout: depth = longest prerequisite path
depth = {}
def d(n):
    if n not in depth:
        ps = [a for a, b in edges if b == n]
        depth[n] = 0 if not ps else 1 + max(d(p) for p in ps)
    return depth[n]
for n in nodes: d(n)
order = "FREGAC"
layers = {}
for n in sorted(nodes, key=lambda x: (depth[x], order.index(x[0]), int(x[1:]))):
    layers.setdefault(depth[n], []).append(n)
for lv, ns in layers.items():
    for i, n in enumerate(ns):
        nodes[n]["layer"], nodes[n]["slot"], nodes[n]["width"] = lv, i, len(ns)

phases = [
    {"name": "Foundations", "nodes": ["F1", "F2"], "time": "3-5 days"},
    {"name": "RAG fundamentals", "nodes": [f"R{i}" for i in range(1, 10)], "time": "2-3 weeks"},
    {"name": "RAG evaluation", "nodes": [f"E{i}" for i in range(1, 9)], "time": "1.5-2 weeks"},
    {"name": "Advanced and production RAG", "nodes": ["R10", "R11", "R12", "F3"], "time": "2 weeks"},
    {"name": "GraphRAG", "nodes": [f"G{i}" for i in range(1, 8)], "time": "2-3 weeks"},
    {"name": "Agentic AI", "nodes": [f"A{i}" for i in range(1, 12)], "time": "3-4 weeks"},
    {"name": "Agent evaluation and capstones", "nodes": ["E9", "E10", "C1"], "time": "2 weeks"},
]
missing = set(nodes) ^ set(names)
assert not missing, missing
out = {"nodes": list(nodes.values()), "edges": edges, "phases": phases}
(root / "src" / "data" / "roadmap.json").write_text(json.dumps(out, indent=1))
print(len(nodes), "nodes", sum(len(n["topics"]) for n in nodes.values()), "topics",
      sum(t["added"] for n in nodes.values() for t in n["topics"]), "added", max(depth.values()) + 1, "layers")
print({k: len(v) for k, v in layers.items()})
