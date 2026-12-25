# Groundwork: AI Engineering Roadmap — Site Plan

Working name: **Groundwork** (an original name; easy to change). Tagline: *"A roadmap from RAG to agents, with the evals to prove it works."*

Status (Dec 25): build steps 1 to 3 done in React, content batch 1 done (F1, F2, R1, R2, R3: 50 pages). Deployed to GitHub Pages.

---

## 1. Goal and audience

**Goal:** one free, static study site that turns the RAG, GraphRAG, Agentic AI and Evaluation syllabus into a visual roadmap, a checklist per topic, and hands-on drills, so a learner can see where they are, what to study next, and what to build to prove it.

**Audience:**
- Backend and software engineers moving into AI engineering roles.
- People preparing for AI engineer interviews (concept questions + system design).
- People who want to build portfolio projects, not just read.

**What "done" looks like for a learner:** every node on the roadmap is green, each node's mini project is built, and they can answer its interview questions out loud.

**Design principles**
- Concept first, framework second (the syllabus says this too).
- Every topic ends in something you can *do*: a question to answer, an exercise to code, or a design to sketch.
- Original look, content and branding. The NeetCode idea we borrow is only the *format* (roadmap graph + checklists + difficulty tags), nothing else.

---

## 2. How the site is organised

Three levels, like a roadmap of practice lists:

1. **Track** — the 4 subjects plus a short foundations track: Foundations, RAG, Evaluation, GraphRAG, Agentic AI.
2. **Node** — a category box on the roadmap graph (e.g. "Chunking", "Reranking"). 44 nodes in total.
3. **Topic** — one checklist row inside a node, with a difficulty tag, which opens its own topic page. about 470 topics.

Difficulty tags: **Basic**, **Core**, **Advanced** (original labels, colour-coded).

Topics marked **(+)** are not in the pasted syllabus; I added them because they come up in real AI engineering work or interviews. Everything else comes straight from the syllabus.

---

## 3. Roadmap graph (nodes and prerequisites)

Arrows mean "study this first". Node IDs are used in the content files.

```
F1 LLM Basics(+) ─┬─> R1 RAG Fundamentals ─> R2 Doc Processing ─> R3 Chunking ─┐
F2 Prompting(+) ──┘                       └─> R4 Embeddings ─> R5 Vector DBs ──┤
                                                                               v
                             R6 Retrieval ─> R7 Query Transformation ─> R8 Reranking
                                   │                                         │
                                   v                                         v
                       E1 ML Metrics ─> E2 IR Metrics ─> E3 RAG Retrieval Eval
                                                                 │
                     R9 Context & Generation ─> E4 RAG Generation Eval ─> E5 End-to-end RAG Eval
                                   │
                                   v
                       R10 Advanced RAG Architectures ─> R11 Production RAG ─> R12 RAG Security
                                   │                               │
          E6 Eval Methods ─> E7 LLM-as-a-Judge ─> E8 Eval Tools    └─> F3 Guardrails(+)
                                   │
   G1 KG Fundamentals ─> G2 KG Construction ─> G3 Graph DBs ─> G4 GraphRAG Architecture
                                                                  │
                                    G5 Graph Retrieval ─> G6 Advanced Graph ─> G7 GraphRAG vs RAG
                                   │
   A1 Agent Foundations ─> A2 Tool Calling ─> A3 Planning ─> A4 Memory ─> A5 Architectures
                                                                             │
                     A6 Multi-Agent ─> A7 LangGraph ─> A8 MCP & A2A ─> A9 Other Frameworks
                                   │
          A10 Production Agents ─> A11 Agent Security ─> E9 Agent Eval ─> E10 Observability(+)
                                   │
                         C1 Capstones & System Design (+)
```

Exact prerequisite edges (the site draws the graph from this list):

| Node | Needs |
|---|---|
| F1 LLM Basics (+) | none |
| F2 Prompting & Structured Output (+) | F1 |
| R1 RAG Fundamentals | F1, F2 |
| R2 Document Processing | R1 |
| R3 Chunking | R2 |
| R4 Embeddings | R1 |
| R5 Vector Databases & ANN | R4 |
| R6 Retrieval Strategies | R3, R5 |
| R7 Query Transformation | R6 |
| R8 Reranking | R6 |
| R9 Context Construction & Generation | R8 |
| R10 Advanced RAG Architectures | R7, R9, E3 |
| R11 Production RAG | R10 |
| R12 RAG Security | R11 |
| F3 Guardrails (+) | R12 |
| E1 ML Metrics | none (can start anytime) |
| E2 IR Metrics | E1, R6 |
| E3 RAG Retrieval Eval | E2 |
| E4 RAG Generation Eval | E3, R9 |
| E5 End-to-end RAG Eval | E4 |
| E6 Eval Methodologies | E5 |
| E7 LLM-as-a-Judge | E6 |
| E8 Eval Frameworks & Tools | E7 |
| G1 Knowledge Graph Fundamentals | R1 |
| G2 KG Construction | G1 |
| G3 Graph Databases | G1 |
| G4 GraphRAG Architecture | G2, G3, R10 |
| G5 Graph Retrieval Strategies | G4 |
| G6 Advanced Graph Concepts | G5 |
| G7 GraphRAG vs Traditional RAG | G5 |
| A1 Agent Foundations | F2 |
| A2 Tool Calling & Execution | A1 |
| A3 Planning & Reasoning | A1 |
| A4 Agent Memory | A2, R5 |
| A5 Agent Architectures | A3 |
| A6 Multi-Agent Systems | A5 |
| A7 LangGraph | A5 |
| A8 MCP & A2A | A2 |
| A9 Other Frameworks | A7 |
| A10 Production Agent Engineering | A6, A7 |
| A11 Agent Security | A10 |
| E9 Agent Evaluation | A10, E7 |
| E10 Observability & Online Monitoring (+) | E9, R11 |
| C1 Capstones & System Design (+) | R11, G7, E9 |

---

## 4. Full content inventory

Legend: **B** = Basic, **C** = Core, **A** = Advanced, **(+)** = added by me.

### Track 0: Foundations (+)
Short on-ramp so the RAG track doesn't assume LLM knowledge.

**F1 LLM Basics (+)**
- B Tokens and tokenization (+)
- B Context window and its cost (+)
- B Temperature, top-p and sampling (+)
- B Knowledge cutoff and why models hallucinate (+)
- C Model choice: size, latency, cost trade-offs (+)
- C Prompt caching and token pricing (+)

**F2 Prompting & Structured Output (+)**
- B System vs user prompts (+)
- B Few-shot prompting (+)
- C Structured outputs and JSON schema
- C Output validation and retries (+)

**F3 Guardrails (+)**
- C Input and output guardrails (+)
- C PII detection and redaction (+)
- C Topic and policy filters (+)
- A Guardrail evaluation: false positives vs misses (+)

### Track 1: RAG

**R1 RAG Fundamentals**
- B What is RAG?
- B Why RAG: knowledge cutoff
- B Why RAG: hallucinations
- B Why RAG: domain-specific knowledge
- B Why RAG: frequently changing information
- B Why RAG: context limitations
- C RAG vs fine-tuning vs long context
- B Naive RAG architecture
- B The 8-step RAG pipeline (ingest, preprocess, chunk, embed, store, retrieve, build context, generate)

**R2 Document Processing**
- B Document loaders and ingestion pipelines
- B Formats: PDF
- B Formats: DOCX
- B Formats: CSV
- B Formats: HTML
- B Formats: JSON
- B Formats: Markdown
- C Text extraction and preprocessing
- C Cleaning and normalization
- C OCR and layout-aware parsing (+)
- A Handling tables, images and structured documents
- C Metadata extraction and enrichment
- C Document deduplication
- A Incremental ingestion and document updates

**R3 Chunking**
- B Fixed-size chunking
- B Recursive character splitting
- B Sentence-based chunking
- C Semantic chunking
- C Structure-aware chunking
- B Chunk size and chunk overlap
- C Parent-child chunking
- C Why chunk boundaries matter
- C How chunk size affects retrieval quality
- C When overlap helps and when it hurts
- A Preserving document context across chunks
- A Late chunking (+)

**R4 Embeddings**
- B What are embeddings?
- B How embedding models work (conceptual)
- C Dense vs sparse embeddings
- B Embedding dimensions
- B Cosine similarity
- B Dot product similarity
- B Euclidean distance
- C Semantic vs keyword similarity
- C Embedding model selection (MTEB leaderboard) 
- C Embedding model evaluation
- A Matryoshka embeddings and dimension truncation (+, the syllabus's image hints at it)
- A Fine-tuning an embedding model (+)
- A Quantization: binary and int8 embeddings (+)

**R5 Vector Databases & ANN**
- C Approximate nearest neighbours (ANN)
- A HNSW indexing
- A IVF indexing
- A Product quantization (+)
- C Metadata filtering (pre- vs post-filtering)
- B Vector DB operations: insert, update, delete, search
- B Namespaces and collections
- C Tools to explore: Pinecone, Qdrant, Weaviate, Chroma, FAISS
- C pgvector and "just use Postgres" (+)
- C Choosing a vector DB (+)

**R6 Retrieval Strategies**
- B Dense retrieval
- B Sparse retrieval (BM25)
- B Keyword search
- B Semantic search
- C Hybrid search
- C Metadata-based filtering
- C Maximum Marginal Relevance (MMR)
- C Parent-document retrieval
- A Contextual retrieval
- C Self-query retrieval

**R7 Query Transformation**
- C Multi-query retrieval
- C Query expansion
- C Query rewriting
- A Hypothetical Document Embeddings (HyDE)
- A Query decomposition into sub-questions (+)
- C Query routing (+)

**R8 Reranking**
- B What is reranking?
- B Retrieval vs reranking
- C Cross-encoder vs bi-encoder
- C Reciprocal Rank Fusion (RRF)
- C Cohere Rerank
- C BGE Reranker
- B Top-K selection
- C Relevance scoring
- A Reranking latency and cost trade-offs
- A LLM-based reranking (+)
- A ColBERT and late interaction (+)

**R9 Context Construction & Generation**
- C Context window management
- A Context compression
- C Contextual relevance
- C Context ordering
- C Lost-in-the-middle problem
- B Prompt construction for RAG
- C Grounded generation
- C Citation generation
- C Source attribution
- C Handling insufficient context
- A Abstention mechanisms
- C Hallucination mitigation

**R10 Advanced RAG Architectures**
- B Naive RAG
- C Advanced RAG
- C Modular RAG
- A Corrective RAG (CRAG)
- A Self-RAG
- A Adaptive RAG
- A Agentic RAG
- A Multi-hop RAG
- A Iterative retrieval
- A Multi-vector retrieval
- A Multi-modal RAG
- C Structured data RAG (text-to-SQL)

**R11 Production RAG**
- C Caching embeddings and retrieval results
- C Semantic caching (+)
- C Asynchronous ingestion
- C Background indexing
- C Document versioning
- C Handling document deletion
- A Access control and tenant isolation
- A Retrieval latency optimization
- C Token consumption optimization
- C Observability and logging
- A Re-embedding when you change models (+)

**R12 RAG Security**
- A Prompt injection in retrieved documents
- A Data leakage
- A Unauthorized document retrieval
- C Permission-aware retrieval (+)

### Track 2: Evaluation

**E1 ML Evaluation Fundamentals**
- B Confusion matrix
- B Accuracy
- B Precision
- B Recall
- B F1-score
- B Specificity
- B Sensitivity
- C ROC-AUC
- C PR-AUC
- C Micro vs macro vs weighted averaging
- B MAE
- B MSE
- B RMSE
- C R²
- C MAPE

**E2 Information Retrieval Metrics**
- B Precision@K
- B Recall@K
- C F1@K
- C Mean Reciprocal Rank (MRR)
- C Mean Average Precision (MAP)
- A NDCG@K
- B Hit Rate@K

**E3 RAG Retrieval Evaluation**
- C Context precision
- C Context recall
- C Precision@K, Recall@K, MRR, MAP, NDCG, Hit Rate applied to RAG
- C Context relevance
- C Retrieval coverage
- C Building a retrieval test set from your own documents (+)

**E4 RAG Generation Evaluation**
- C Faithfulness
- C Answer relevance
- C Answer correctness
- C Contextual relevance
- C Groundedness
- C Hallucination rate
- C Citation accuracy
- C Completeness
- C Semantic similarity
- C How these metrics differ (context recall vs context precision vs faithfulness vs answer relevance vs correctness)

**E5 End-to-end RAG Evaluation**
- C End-to-end answer accuracy
- A Retrieval-to-generation effectiveness
- A Abstention accuracy
- C Query resolution rate
- B Latency
- B Token consumption
- B Cost per query

**E6 Evaluation Methodologies**
- B Ground-truth datasets
- B Golden datasets
- C Test case generation
- C Synthetic data generation
- B Human evaluation
- C LLM-as-a-Judge (overview; deep dive in E7)
- C Pairwise evaluation
- C Pointwise evaluation
- C Reference-based evaluation
- C Reference-free evaluation
- C Online vs offline evaluation
- C A/B testing
- C Regression testing
- A Adversarial testing and red teaming
- A Statistical significance
- A Inter-annotator agreement
- A Evaluation dataset contamination
- A Evaluation reproducibility
- C Error analysis: reading failures before picking metrics (+)

**E7 LLM-as-a-Judge**
- B What is LLM-as-a-Judge?
- C Judge model selection
- C Evaluation prompt design
- C Rubric-based evaluation
- C Scoring scales
- C Binary vs numerical scoring
- C Pairwise comparison
- A Position bias
- A Verbosity bias
- A Self-preference bias
- A Judge calibration
- A Human-judge agreement
- A Judge consistency
- A Multiple-judge evaluation

**E8 Evaluation Frameworks & Tools**
- C Ragas: faithfulness, answer relevancy, context precision, context recall, custom metrics
- C DeepEval
- C Arize Phoenix
- C LangSmith
- C TruLens
- C OpenAI Evals
- C Langfuse (+)
- C Promptfoo (+)

**E9 Agent Evaluation**
- C Task completion rate
- C Goal achievement rate
- C Task success rate
- C Partial completion rate
- C Instruction following accuracy
- C Tool selection accuracy
- C Tool calling accuracy
- C Argument accuracy
- C Tool execution success rate
- C Tool routing accuracy
- C Tool error rate
- A Planning accuracy
- A Plan adherence
- A Step efficiency
- A Reasoning consistency
- A Recovery rate
- A Replanning success rate
- A Agent coordination efficiency
- A Handoff success rate
- A Communication accuracy
- A Task delegation accuracy
- A Conflict resolution rate
- A Multi-agent task completion rate
- B Average execution latency
- C P95/P99 latency
- B Token consumption
- C Cost per successful task
- C Tool calls per task
- C Retry rate
- C Failure rate
- C Loop rate
- A Trajectory evaluation vs final-answer evaluation (+)
- A Agent benchmarks: SWE-bench, tau-bench, GAIA (+)

**E10 Observability & Online Monitoring (+)**
- C Tracing LLM calls and spans (+)
- C OpenTelemetry for LLM apps (+)
- C Online eval on sampled production traffic (+)
- C User feedback signals (thumbs, edits) (+)
- A Drift detection and alerting (+)

### Track 3: GraphRAG

**G1 Knowledge Graph Fundamentals**
- B What is a knowledge graph?
- B Graph theory fundamentals
- B Nodes and edges
- B Directed vs undirected graphs
- B Weighted graphs
- B Node and edge properties
- B Entity relationships
- C Graph traversal (BFS/DFS)
- C Neighbourhood exploration
- C Degree centrality
- C Graph connectivity
- C Cycles and paths
- C Ontologies and taxonomies
- C Knowledge representation

**G2 Knowledge Graph Construction**
- C Entity extraction
- C Named Entity Recognition (NER)
- C Relationship extraction
- A Entity resolution
- A Entity disambiguation
- A Coreference resolution
- B Knowledge triplets: subject, predicate, object
- C LLM-based information extraction
- C Schema-based extraction
- C Graph construction from unstructured documents
- C Entity normalization
- C Duplicate entity detection
- C Graph deduplication
- A Ontology design

**G3 Graph Databases**
- C Property graphs
- C RDF graphs
- C Graph database architecture
- C Cypher query language
- C SPARQL fundamentals
- C Graph traversal queries
- C Indexing and graph search
- A Graph updates and transactions
- C Tools to explore: Neo4j, Amazon Neptune, NetworkX

**G4 GraphRAG Architecture**
- C Document ingestion for GraphRAG
- C Entity and relationship extraction
- C Knowledge graph construction
- A Community detection
- A Community summarization
- A Hierarchical community structures
- C Graph indexing
- C Query processing
- C Graph-based retrieval
- C Context generation from a graph
- C LLM response generation
- A Microsoft GraphRAG: global search
- A Microsoft GraphRAG: local search
- A Microsoft GraphRAG: DRIFT search
- A Microsoft GraphRAG: community reports
- A Microsoft GraphRAG: hierarchical graph organization
- A LightRAG and cheaper GraphRAG variants (+)

**G5 Graph Retrieval Strategies**
- C Entity-based retrieval
- C Relationship-based retrieval
- C Neighbourhood retrieval
- A Multi-hop graph traversal
- A Path-based retrieval
- A Subgraph extraction
- A Community-based retrieval
- A Graph embeddings
- A Graph-enhanced vector search
- A Hybrid graph + vector retrieval
- C Text-to-Cypher (+)

**G6 Advanced Graph Concepts**
- A Node2Vec
- A Graph Neural Networks (GNN) fundamentals
- A Knowledge graph completion
- A Link prediction
- A Graph clustering
- A Leiden community detection
- A Dynamic knowledge graphs
- A Temporal knowledge graphs
- A Multi-modal knowledge graphs
- A Graph pruning
- A Graph summarization

**G7 GraphRAG vs Traditional RAG**
- C Retrieval: similarity vs relationships
- C Data structure: chunks vs nodes and edges
- C Best fit: fact lookup vs relationship-heavy questions
- C Multi-hop reasoning
- C Indexing complexity and cost
- C Combining both in practice
- C When not to use GraphRAG (+)

### Track 4: Agentic AI

**A1 Agent Foundations**
- B What is an AI agent?
- B LLM apps vs AI agents
- B Agent architecture
- B Agent execution loop
- C Perception, planning, action and observation
- C ReAct (reasoning + acting)
- C State management
- C Agent autonomy levels
- C Deterministic vs non-deterministic workflows
- C Workflows vs agents: when you don't need an agent (+)
- C Agent orchestration

**A2 Tool Calling & Execution**
- B Function calling APIs
- B Tool definitions and schemas
- C Tool selection
- C Tool routing
- C Tool execution
- C Tool response parsing
- C Error handling
- C Retry mechanisms
- C Tool chaining
- A Parallel tool execution
- C Human approval before execution
- A Tool permissions and access control
- A Idempotency
- C Handling external API failures
- C Writing good tool descriptions (+)

**A3 Planning & Reasoning**
- B Chain of Thought basics
- C ReAct prompting
- C Task decomposition
- C Goal-oriented planning
- C Plan-and-Execute
- C Reflection and self-criticism
- C Self-correction
- A Tree of Thoughts
- C LLM-based decision making
- A Dynamic replanning
- A Handling failed plans
- A Reasoning under uncertainty
- C Reasoning models and thinking budgets (+)

**A4 Agent Memory**
- B Short-term memory
- B Long-term memory
- C Episodic memory
- C Semantic memory
- C Procedural memory
- C Conversation history management
- C Memory summarization
- C Memory retrieval
- C Memory persistence
- C Vector-based memory
- A Knowledge-graph-based memory
- A Memory consolidation
- A Forgetting and memory updates
- C Context engineering for long-running agents (+)

**A5 Agent Architectures**
- B Single-agent architecture
- C Multi-agent architecture
- C Supervisor-worker
- A Hierarchical agents
- C Collaborative agents
- A Competitive agents
- C Sequential agent workflows
- C Parallel agent workflows
- C Planner-executor
- C Router-based
- A Agent swarms
- A Blackboard architecture

**A6 Multi-Agent Systems**
- C Agent communication
- C Message passing
- C Shared state
- C Task delegation
- C Agent specialization
- C Agent coordination
- A Conflict resolution
- A Consensus mechanisms
- C Agent handoffs
- A Deadlock prevention
- A Managing agent loops
- A Multi-agent orchestration

**A7 LangGraph**
- C State graphs
- C Nodes and edges
- C Conditional edges
- C Checkpointing
- C Persistence
- C Interrupts and human-in-the-loop
- A Subgraphs
- A Durable execution

**A8 MCP & A2A**
- C MCP architecture
- C MCP clients and servers
- C MCP resources
- C MCP tools
- C MCP prompts
- C Transport mechanisms (stdio, streamable HTTP)
- A MCP authentication and security
- A Agent-to-Agent (A2A) protocol fundamentals
- C Build your own MCP server (+)

**A9 Other Frameworks**
- C LangChain
- C CrewAI
- C Microsoft AutoGen
- C PydanticAI
- C LlamaIndex (+, named in the syllabus intro)
- C Provider agent SDKs (OpenAI Agents SDK, Claude Agent SDK) (+)
- C Framework or plain code: how to choose (+)

**A10 Production Agent Engineering**
- C Agent observability
- C Execution tracing
- C State persistence
- A Checkpoint recovery
- C Timeouts
- C Retry policies
- C Rate limiting
- C Token and cost optimization
- A Concurrent execution
- A Async orchestration
- C Infinite loop prevention
- C Human-in-the-loop controls
- A Failure recovery
- A Deterministic workflow boundaries

**A11 Agent Security**
- A Agent sandboxing
- A Tool security
- A Prompt injection (direct and indirect)
- A Excessive agency
- A Least-privilege credentials for tools (+)
- C OWASP Top 10 for LLM applications (+)

### Track 5: Capstones & System Design (+)
Interview-style "design X" drills, each one pulling from several nodes. Each has a prompt, constraints, a hint ladder, and a reference design.
- C Design a docs Q&A bot for a 10k-page company wiki
- C Design a customer-support RAG with per-tenant permissions
- A Design a GraphRAG system over news articles for "who is connected to whom" questions
- A Design a research agent that searches, reads and writes a cited report
- A Design an eval pipeline that blocks a bad prompt change before release
- A Design a multi-agent coding assistant with human approval for risky steps
- C Build: RAG over your own resume and projects (portfolio piece)
- A Build: an MCP server for a Spring Boot service (bridges backend experience to agents)

**Counts:** 44 nodes, about 470 checklist rows (about 410 from the syllabus and 60 added).

---

## 5. Completed study sequence

The pasted text stops at "Phase 2 — RAG evaluation". I finished it in the same spirit; phases 2 to 6 are my additions.

| Phase | Covers | Nodes | Suggested time |
|---|---|---|---|
| 0 Foundations (+) | LLM basics, prompting | F1, F2 | 3–5 days |
| 1 RAG fundamentals (from syllabus) | Processing, embeddings, vector DBs, retrieval, reranking, generation | R1–R9 | 2–3 weeks |
| 2 RAG evaluation (from syllabus, details mine) | ML and IR metrics, RAG retrieval and generation metrics, methods, judges, tools | E1–E8 | 1.5–2 weeks |
| 3 Advanced and production RAG | Advanced architectures, production, security, guardrails | R10–R12, F3 | 2 weeks |
| 4 GraphRAG | KG basics, construction, graph DBs, GraphRAG, comparison | G1–G7 | 2–3 weeks |
| 5 Agentic AI | Foundations to production and security | A1–A11 | 3–4 weeks |
| 6 Agent evaluation and capstones | Agent metrics, observability, design drills | E9, E10, C1 | 2 weeks |

Total: roughly 13–17 weeks part-time. The site shows this as a "Study plan" view next to the graph.

---

## 6. What each page holds

### Node page (the checklist view, like a practice list)
- Node title, track, one-line "why it matters".
- Progress bar (x of y done).
- Table of topics: checkbox, topic name (links to its page), difficulty tag, type icons (has exercise / has interview questions), "added" badge for (+) items.
- Prerequisite and "unlocks next" chips.
- One node-level mini project.

### Topic page (template)
1. **In one paragraph** — plain explanation, 100–200 words.
2. **Key concepts** — 3–7 bullets with the terms an interviewer expects.
3. **Diagram** — a Mermaid diagram (pipeline, graph, or sequence). Diagram idea written in the content file; drawn as code so it stays editable.
4. **Worked example** — small code or a numeric example (e.g. computing NDCG@3 by hand).
5. **Common mistakes / trade-offs** — 2–4 bullets.
6. **Interview questions** — 3–5 questions with a collapsible model answer.
7. **Hands-on** — one exercise (15–60 min) with acceptance criteria, in Python by default.
8. **Further reading** — 2–4 slots for official docs or the original paper, filled during the build with sources I check.
9. Checkbox "I've got this" plus a private notes box (saved in the browser).

Not every Basic topic needs all nine parts; a short topic can be sections 1, 2, 6 and 9.

### Other pages
- **Home**: the roadmap graph, overall progress, "continue where you left off".
- **Study plan**: the phase table above as a timeline with checkboxes per week.
- **All topics**: one long filterable list (search, difficulty, track, done/not done, added-only).
- **Interview drill**: random question from topics you've finished, reveal answer, mark "knew it / review again".
- **About**: what the site is, how progress is stored (only in your browser).

---

## 7. Site features

**Must have (v1)**
- Roadmap graph: nodes coloured by track, filled by progress, locked look when prerequisites aren't done (still clickable). Click a node to open it.
- Per-topic checkbox; progress stored in `localStorage`. Export/import progress as a JSON file so it survives a browser change.
- Filters on node and all-topics pages: difficulty, track, status.
- Search over topic titles, key concepts and interview questions (client-side).
- Dark and light theme.
- Works well on a phone.

**Nice to have (v2)**
- Interview drill mode with spaced repetition ("review again in 3 days").
- Streaks and a weekly goal.
- Optional sync of progress through a GitHub gist or a small backend (only if you want it later).
- "Share my progress" image card for LinkedIn.

---

## 8. Tech stack (updated Dec 25: React, ready for a backend)

The site uses React so a backend can be added later. The site is a React single-page app built with Vite, deployed to GitHub Pages as a static build. Every page reads and writes through one small data layer, so swapping in a backend changes one file, not the pages.

| Need | Choice | Why |
|---|---|---|
| UI | **React 19** + **Vite** | Fast dev server, static build for Pages. |
| Routing | React Router `HashRouter` | Deep links work on GitHub Pages with no server rewrites. |
| Data layer | `src/api/index.js` | The only place that loads roadmap, content and progress. Static today; set `VITE_API_URL` to use a backend. |
| Roadmap data | `src/data/roadmap.json`, generated from this plan by `tools/build_roadmap.py` | Section 4 of this file is the source of truth for nodes, topics and edges. |
| Content | `src/content/*.js`, one file per batch, keyed by topic id | Plain objects: easy to write, review, and later serve as JSON from an API. |
| Graph | Hand-built SVG in `RoadmapGraph.jsx`, layered by prerequisite depth | No graph library. |
| Diagrams | Mermaid, loaded from a CDN only on pages that have one | Keeps the main bundle small. |
| Search | In-memory search over titles and page text | ~500 topics is small enough; no index service needed. |
| Progress | `localStorage` via the data layer, plus JSON backup and restore | No accounts needed today. |
| Hosting | GitHub Pages, deployed by a GitHub Actions workflow on push to `main` | Free. |

**Backend contract (for later).** With `VITE_API_URL` set, the data layer calls:
- `GET /roadmap` returns the same shape as `roadmap.json`
- `GET /content` returns `{ topicId: TopicContent }`, same shape as the content files
- `GET /progress` and `PUT /progress` read and write `{ done, notes, drill, last }` for the signed-in user

A Spring Boot or FastAPI service that serves these four endpoints plugs straight in; auth can use a session cookie (requests send credentials).

**Folder layout**
```
ai-eng-study-site/
  plan.md  README.md  package.json  vite.config.js  index.html
  tools/build_roadmap.py          # plan.md -> src/data/roadmap.json
  .github/workflows/deploy.yml    # build + deploy to GitHub Pages
  public/logo.svg
  src/
    api/index.js                  # data layer (static now, backend later)
    store.jsx                     # app state: roadmap, content, progress
    data/roadmap.json
    content/index.js, foundations.js, rag-basics.js, rag-ingest.js, ...
    components/ Layout, RoadmapGraph, TopicTable, Quiz, Mermaid, Bits
    pages/ Roadmap, NodePage, TopicPage, Topics, Plan, Drill, About, NotFound
```

**Brand (original):** name "Groundwork", a layered-blocks logo, track colours: Foundations grey, RAG teal, Evaluation amber, GraphRAG violet, Agents coral, Capstones blue. No NeetCode names, layout copies, colours or text.

### Page depth (decided Dec 25)
Page depth aims at keeping it engaging and complete enough for working AI engineers:
- **Basic topics: short pages.** A one-line hook, one paragraph, 3 to 4 key concepts, and a one-question quick check. Readable in two minutes so people move fast through what they know.
- **Core and Advanced topics: full pages.** Hook, paragraph, key concepts, a Mermaid diagram where it helps, a worked example or code where it helps, trade-offs and common mistakes, a quick check, 1 to 2 interview questions with model answers, and a Python exercise with "done when" criteria.
- **Every node:** a short "why it matters" intro and one node project that ties its topics together into something portfolio-worthy.
- **Engagement:** instant-feedback quick checks, a toast when a node is completed, progress bars everywhere, a "Continue" button, and an interview drill that repeats questions you marked "review again".
- **Further reading:** added only with links I've checked open the right source. Batch 1 has none yet because paper sites weren't reachable from my build environment.

## 9. Build order

Each step ends with something you can open and check.

1. ✅ **Skeleton** — React + Vite project, `roadmap.json` with all 44 nodes and edges, empty topic stubs generated from section 4 (title + difficulty only). Result: every page exists and links work.
2. ✅ **Roadmap and checklists** — SVG graph, node pages, topic checkboxes, progress bars, localStorage, export/import. Result: the site is usable as a tracker even before content is written.
3. ✅ **Filters and search** — all-topics page, filters, in-memory search. Study plan page. Interview drill (moved up from step 8).
4. **Content batch 1: Foundations + RAG.** ✅ F1, F2, R1, R2, R3 done. R4–R9 next.
5. **Content batch 2: Evaluation (E1–E8)**.
6. **Content batch 3: Advanced RAG, GraphRAG (R10–R12, F3, G1–G7)**.
7. **Content batch 4: Agents and agent eval (A1–A11, E9, E10)**.
8. **Capstones + interview drill mode**.
9. **Deploy** to GitHub Pages or Cloudflare Pages.

Content is most of the work (about 470 topic pages). To keep it cheap, steps 1–3 come first so the site is useful as a tracker straight away, then content goes in batch by batch, and you can stop or reorder batches anytime.

---

## 10. Decisions (answered Dec 25)

1. Name: Groundwork (kept).
2. Hosting: GitHub Pages.
3. Page depth: see "Page depth" in section 8.
4. Exercises: Python.
5. Tech stack: React, structured so a backend can be added (Dec 25).
