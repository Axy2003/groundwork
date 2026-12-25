// Track 1: R1 RAG Fundamentals
const whyQuiz = (q, options, answer, why) => ({ q, options, answer, why });

export default {
  "node:R1": {
    why: "RAG is the most common LLM pattern in production. Almost every company chatbot, internal search assistant and docs bot is some version of it.",
    project: {
      title: "Your first RAG in 80 lines",
      task: "Build a naive RAG over 20 to 50 Markdown or text files you care about (your notes, a framework's docs). Chunk by paragraphs, embed with any embedding model, store vectors in a NumPy array, retrieve the top 4 by cosine similarity, and answer with an LLM that must cite the file names it used.",
      criteria: ["Answers 10 test questions you wrote, with citations", "Says \"I don't know\" for 2 questions the files can't answer", "Prints the retrieved chunks so you can see why it answered as it did"],
    },
  },
  "r1-what-is-rag": {
    hook: "Open-book exam beats closed-book exam. RAG gives the model the book.",
    summary: "**Retrieval-Augmented Generation (RAG)** answers a question in two moves: first **retrieve** the most relevant pieces of your own data, then **generate** an answer with an LLM that is told to use those pieces. The model's general language skill stays the same; what changes is that the facts come from your documents, fetched fresh at query time.",
    concepts: ["Retriever: finds relevant chunks (vector search, keyword search or both)", "Generator: the LLM that writes the answer from the chunks", "Knowledge lives outside the model, so you update it by re-indexing, not retraining", "Citations become possible because you know which chunks were used"],
    diagram: "flowchart LR\n  Q[Question] --> R[Retrieve top-k chunks]\n  KB[(Your documents)] --> R\n  R --> P[Prompt: question + chunks]\n  P --> G[LLM generates grounded answer]",
    quiz: whyQuiz("What does RAG change about the model?", ["Its weights", "The information it sees at query time", "Its tokenizer", "Its context window size"], 1, "RAG leaves the model untouched and changes what you put in its prompt."),
    questions: [{ q: "Explain RAG to a product manager in two sentences.", a: "Before the AI answers, we search our own documents for the most relevant passages and give them to it. It then answers from those passages and can show which ones it used, so answers stay current and checkable." }],
  },
  "r1-why-rag-knowledge-cutoff": {
    hook: "The model's training stopped on a date. Your business didn't.",
    summary: "A model knows nothing after its training cutoff, and nothing that was never public, like your internal wiki. RAG closes that gap by fetching current documents at question time, so yesterday's policy change is answerable today without retraining.",
    concepts: ["Cutoff gaps: recent events, new product versions, changed prices", "Re-indexing a document takes minutes; retraining a model takes weeks", "Store a last-updated date in metadata so answers can say how fresh they are"],
    quiz: whyQuiz("Your HR policy changed last week. What's the fastest way to make the chatbot answer correctly?", ["Fine-tune the model", "Re-index the new policy document", "Wait for the next model release", "Raise the temperature"], 1, "Updating the retrieval index makes the new text available immediately."),
  },
  "r1-why-rag-hallucinations": {
    hook: "Give the model the facts and tell it to stay inside them. Hallucinations drop sharply.",
    summary: "Models hallucinate most when they must recall rare facts from memory. With RAG the facts sit in the prompt, and you can instruct the model to answer only from them, cite them, and refuse when they're missing. That doesn't make hallucination impossible, which is why RAG pairs with evaluation of **faithfulness** (track 2).",
    concepts: ["Grounding: answer only from provided context", "Citations let users and evals check each claim", "Abstention: \"The documents don't say\" is a valid answer", "Bad retrieval still causes wrong answers, just grounded in the wrong chunk"],
    quiz: whyQuiz("RAG retrieved the wrong chunk and the model answered from it. Is that a hallucination?", ["Yes, all wrong answers are hallucinations", "No, it's a retrieval failure; the answer is faithful to a bad context", "No, it's a tokenizer bug", "Yes, because temperature was too high"], 1, "Separating retrieval errors from generation errors is the core idea behind RAG evaluation."),
  },
  "r1-why-rag-domain-specific-knowledge": {
    hook: "No public model has read your contracts, tickets or runbooks.",
    summary: "General models know general things. Company-specific knowledge such as internal APIs, contracts, support history and product specs was never in their training data. RAG lets you use that private knowledge without sending it to a training pipeline, and with access control applied at retrieval time.",
    concepts: ["Private data stays in your store; only retrieved snippets reach the model", "Domain jargon may need better chunking, hybrid search or a tuned embedding model", "Access control belongs in retrieval (see R12)"],
    quiz: whyQuiz("Why is RAG often preferred over fine-tuning for internal documents?", ["It's always more accurate", "Documents can be updated, permissioned and cited without retraining", "Fine-tuning is impossible for private data", "RAG needs no infrastructure"], 1, "Freshness, permissions and citations are the practical wins."),
  },
  "r1-why-rag-frequently-changing-information": {
    hook: "Prices, stock levels, on-call rotas: if it changes weekly, it belongs in retrieval, not in weights.",
    summary: "Information that changes often would go stale inside a fine-tuned model almost immediately. RAG keeps the volatile facts in an index you update continuously, and the model just reads the latest version. For truly live data (an order status), call an API as a tool instead of indexing it.",
    concepts: ["Index refresh: scheduled, event-driven or incremental (see R2)", "Very live data: use a tool or API call rather than a vector index", "Show source dates so users can judge freshness"],
    quiz: whyQuiz("A user asks \"Where is my order right now?\". Best approach?", ["Index all order statuses nightly in a vector DB", "Call the order-status API as a tool", "Fine-tune weekly", "Answer from the model's memory"], 1, "Live, per-user data comes from an API call, not a document index."),
  },
  "r1-why-rag-context-limitations": {
    hook: "You can't paste 50,000 pages into a prompt, and even if you could, you wouldn't want to pay for it.",
    summary: "Even million-token windows hold only a slice of a large knowledge base, and stuffing them is slow and expensive. Retrieval selects the few thousand most relevant tokens, which keeps cost and latency down and often improves accuracy because the model isn't distracted by irrelevant text.",
    concepts: ["Retrieval is a relevance filter in front of the context window", "Fewer, better chunks often beat more chunks", "Cost scales with tokens sent on every query"],
    quiz: whyQuiz("Why can sending fewer chunks improve answer quality?", ["Models prefer short prompts by policy", "Less irrelevant text means less distraction and less lost-in-the-middle", "It changes the tokenizer", "It doesn't; more is always better"], 1, "Noise in the context hurts. Precision matters, not just recall."),
  },
  "r1-rag-vs-fine-tuning-vs-long-context": {
    hook: "The most common AI engineering interview question in one line: \"Should we use RAG or fine-tune?\" The real answer is usually \"it depends on what you're trying to change\".",
    summary: "**RAG** changes what the model *knows at query time*: best for facts, freshness, citations and permissions. **Fine-tuning** changes how the model *behaves*: style, format, domain language, or a narrow task done cheaply by a small model. **Long context** skips retrieval by sending everything: simplest when the corpus is small and queries are few.\n\nThey combine well: a fine-tuned small model can answer over retrieved chunks, and a long-context model can read the top 50 retrieved chunks instead of the top 5.",
    concepts: ["Knowledge problem → RAG; behaviour or format problem → fine-tuning", "Long context: small corpus, low query volume, no infrastructure", "Fine-tuning does not reliably teach new facts and can't cite sources", "Cost profile: RAG pays per query plus an index; fine-tuning pays up front plus re-training"],
    diagram: "flowchart TD\n  S{What needs to change?} -->|Facts, freshness, citations| RAG[RAG]\n  S -->|Tone, format, narrow skill| FT[Fine-tune]\n  S -->|Small corpus, few queries| LC[Long context]\n  RAG --> X[Combine when both apply]\n  FT --> X",
    example: { text: "A decision table you can say out loud in an interview:\n\nDocs change weekly and users need sources → RAG. Outputs must follow a strict house style → fine-tune (or few-shot first). One 80-page contract, ten questions a day → long context. Thousands of support articles plus a brand voice → RAG over a lightly fine-tuned or well-prompted model." },
    pitfalls: ["Fine-tuning to add knowledge, then finding it's stale and uncitable", "Choosing long context for a large, busy corpus and paying for every token on every query", "Skipping the cheapest option: better prompts and few-shot examples"],
    quiz: whyQuiz("Your bot's facts are right but it sounds robotic and ignores the brand style guide. What fits best?", ["More retrieved chunks", "Fine-tuning or few-shot examples for style", "Long context", "A bigger vector DB"], 1, "That's a behaviour problem, not a knowledge problem."),
    questions: [
      { q: "When would you fine-tune instead of using RAG?", a: "When the problem is behaviour rather than knowledge: a consistent format or tone, a specialised classification or extraction task, or making a small cheap model match a large one on a narrow job. Facts that change or need citing still come from retrieval." },
      { q: "With million-token windows, is RAG dead?", a: "No. Long context helps, but sending a whole corpus on every query is slow and costly, recall in very long prompts is uneven, it doesn't scale past the window, and it doesn't handle per-user permissions. Retrieval still selects what's worth sending; long context lets you send more of it." },
    ],
    exercise: { task: "Take one document of about 20 pages. Answer 10 questions twice: once by pasting the whole document (long context), once with a simple top-4 retrieval. Record accuracy, input tokens and latency for both.", criteria: ["A comparison table of the two approaches", "A short paragraph on when you'd pick each for this document"] },
  },
  "r1-naive-rag-architecture": {
    hook: "Naive doesn't mean bad. It's the baseline every fancier RAG is measured against.",
    summary: "**Naive RAG** is the simplest end-to-end version: split documents into fixed-size chunks, embed them, store vectors, embed the question, take the top-k nearest chunks, paste them into a prompt and generate. It works surprisingly well on clean data and is the baseline you should build and evaluate first before adding reranking, query rewriting or graphs.",
    concepts: ["Offline indexing path vs online query path", "Single retrieval step, no reranking, no query rewriting", "Typical failure points: bad chunks, wrong top-k, irrelevant context, no abstention"],
    diagram: "flowchart LR\n  subgraph Offline indexing\n  D[Docs] --> C[Chunk] --> E[Embed] --> V[(Vector store)]\n  end\n  subgraph Online query\n  Q[Question] --> QE[Embed] --> S[Top-k search] --> P[Prompt] --> L[LLM] --> A[Answer]\n  end\n  V --> S",
    quiz: whyQuiz("Why build naive RAG first?", ["It's the final production design", "It gives a measured baseline to compare improvements against", "Interviewers require it", "It needs no embeddings"], 1, "Without a baseline you can't prove that reranking or HyDE actually helped."),
  },
  "r1-the-8-step-rag-pipeline": {
    hook: "Eight steps, eight places to win or lose quality. Debugging RAG starts with knowing which step broke.",
    summary: "1. **Ingestion**: load documents from their sources. 2. **Preprocessing**: extract and clean text. 3. **Chunking**: split into retrievable pieces. 4. **Embedding**: turn chunks into vectors. 5. **Vector storage**: index vectors with metadata. 6. **Retrieval**: find the best chunks for a query. 7. **Context construction**: order, trim and format chunks into a prompt. 8. **Generation**: the LLM writes a grounded, cited answer.\n\nSteps 1 to 5 run offline when documents change; steps 6 to 8 run on every query.",
    concepts: ["Offline (1-5) vs online (6-8)", "Each step has its own node on this roadmap: R2 to R9", "Log intermediate outputs at every step so failures are traceable"],
    diagram: "flowchart LR\n  1[Ingest] --> 2[Preprocess] --> 3[Chunk] --> 4[Embed] --> 5[(Store)]\n  5 --> 6[Retrieve] --> 7[Build context] --> 8[Generate]",
    quiz: whyQuiz("The right answer exists in the PDF, but no retrieved chunk contains it. Which steps do you inspect first?", ["Generation and temperature", "Preprocessing, chunking and retrieval", "Only the LLM prompt", "The tokenizer"], 1, "If the text never reached a chunk, or the chunk wasn't retrieved, the generator never had a chance."),
  },
};
