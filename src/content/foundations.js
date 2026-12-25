// Track 0: Foundations (F1 LLM Basics, F2 Prompting & Structured Output)
export default {
  "node:F1": {
    why: "Every RAG and agent decision is really a decision about tokens, context and cost. Get these right and the rest of the roadmap makes sense.",
    project: {
      title: "Token and cost calculator",
      task: "Write a small Python CLI that takes a prompt file and a model name, counts tokens with `tiktoken` (or your provider's tokenizer), and prints the estimated input cost, the space left in the context window, and the cost of 1,000 such calls.",
      criteria: ["Supports at least two models with different prices and window sizes", "Warns when the prompt uses more than 80% of the window", "Has a unit test for the cost maths"],
    },
  },
  "f1-tokens-and-tokenization": {
    hook: "Your 2,000-word design doc is not 2,000 tokens. Knowing the difference is how you predict cost and context limits.",
    summary: "LLMs don't read characters or words; they read **tokens**, sub-word pieces produced by a tokenizer (usually byte-pair encoding). Common words are one token, rare words split into several, and code, numbers and non-English text often take more tokens than you'd expect. Prices, context windows and rate limits are all counted in tokens.",
    concepts: ["Rule of thumb: about 4 characters or 0.75 English words per token", "Byte-pair encoding (BPE) merges frequent character pairs into a vocabulary", "Each model family has its own tokenizer, so counts differ across providers", "Indian languages and code usually cost more tokens per word than English"],
    quiz: { q: "Why does the same paragraph cost a different amount on two providers?", options: ["Providers round prices differently", "Each model uses its own tokenizer, so the token count differs", "Longer words are always cheaper", "Tokens depend on the user's location"], answer: 1, why: "Token counts come from the model's tokenizer. Different vocabularies split the same text differently." },
    questions: [{ q: "How would you estimate monthly LLM cost for a feature before building it?", a: "Sample realistic inputs, count tokens with the target model's tokenizer, add the expected output tokens, multiply by price per token and by expected calls per month, then add a margin for retries and longer outliers." }],
  },
  "f1-context-window-and-its-cost": {
    hook: "A 200k-token window doesn't mean you should fill it. Every token you send costs money and latency.",
    summary: "The **context window** is the maximum number of tokens (input plus output) a model handles in one call. Bigger windows let you pass whole documents, but cost grows linearly with input tokens, latency grows too, and models often use information in the middle of a long context less reliably.",
    concepts: ["Window = input tokens + output tokens", "Cost and time-to-first-token grow with input size", "Long context is not the same as good recall: see the lost-in-the-middle problem in R9", "Leave room for the answer when you budget the prompt"],
    quiz: { q: "You have a 128k window and a 120k-token prompt. What's the most likely problem?", options: ["None, it fits", "The answer may be cut off because little room is left for output", "The model will refuse all prompts over 100k", "Tokens over 64k are free"], answer: 1, why: "Input and output share the window, so only about 8k tokens remain for the reply." },
  },
  "f1-temperature-top-p-and-sampling": {
    hook: "Same prompt, different answer every time? That's sampling, and you control it.",
    summary: "At each step the model gives a probability for every possible next token. **Temperature** sharpens (low) or flattens (high) that distribution, and **top-p** keeps only the smallest set of tokens whose probabilities add up to p. Low temperature suits extraction, classification and RAG answers; higher values suit brainstorming.",
    concepts: ["Temperature 0 is close to greedy decoding but not perfectly deterministic on most APIs", "Top-p (nucleus sampling) cuts the long tail of unlikely tokens", "Change one of temperature or top-p, not both", "Evals should fix sampling settings so runs are comparable"],
    quiz: { q: "Which setting fits a RAG answer that must stick to the retrieved text?", options: ["Temperature 1.2", "Temperature around 0 to 0.3", "Top-p 1.0 with temperature 2", "It doesn't matter"], answer: 1, why: "Low temperature keeps the model on its most likely, grounded continuation." },
  },
  "f1-knowledge-cutoff-and-why-models-hallucinate": {
    hook: "The model isn't lying. It's predicting plausible text, and plausible isn't the same as true.",
    summary: "A model only knows what was in its training data up to its **knowledge cutoff**. When asked about something it doesn't know, it still produces the most likely-sounding text, which can be confidently wrong: a **hallucination**. Grounding the model in retrieved sources (RAG), asking it to cite, and letting it say \"I don't know\" are the main defences.",
    concepts: ["Training data has a cutoff date; the model can't know later events", "Next-token prediction rewards fluency, not truth", "Hallucinations are more likely for rare facts, numbers, names and citations", "Grounding plus abstention reduces them; nothing removes them completely"],
    quiz: { q: "Which is the best first defence against hallucinated policy answers in a company chatbot?", options: ["Raise temperature", "Retrieve the actual policy text and tell the model to answer only from it", "Use a bigger model and trust it", "Shorten the prompt"], answer: 1, why: "Grounding the answer in retrieved source text is what RAG is for." },
  },
  "f1-model-choice-size-latency-cost-trade-offs": {
    hook: "The best model for a task is usually the cheapest one that passes your eval, not the biggest one on the leaderboard.",
    summary: "Model choice is a three-way trade between **quality, latency and cost**. Large models reason better but are slower and pricier; small models are fast and cheap and often good enough for classification, extraction, routing and reranking. Production systems usually mix them: a small model routes or filters, a large one handles the hard cases.\n\nPick with evidence: build a small eval set, run two or three candidate models, and choose on the quality you need at the latency and cost you can afford.",
    concepts: ["Quality, latency (time to first token, tokens per second) and cost per call", "Model cascades: try the cheap model first, escalate when confidence is low", "Open-weight models trade hosting effort for control and data privacy", "Re-check choices when new model versions ship"],
    diagram: "flowchart LR\n  Q[User request] --> R{Router: small model}\n  R -- simple --> S[Small fast model]\n  R -- hard --> L[Large model]\n  S --> A[Answer]\n  L --> A",
    pitfalls: ["Choosing by leaderboard instead of your own eval data", "Ignoring output-token price, which is often several times the input price", "Measuring average latency only; users feel the P95"],
    quiz: { q: "A ticket classifier gets 96% with a large model and 95% with a small one that is 15x cheaper. What's the usual call?", options: ["Large model, quality first", "Small model, and route low-confidence cases to the large one", "Neither, train your own from scratch", "Use both on every ticket and average"], answer: 1, why: "A cascade keeps most of the savings and catches the hard cases." },
    questions: [
      { q: "How would you decide between a large and a small model for a new feature?", a: "Define the quality bar with an eval set, measure each candidate on quality, P50/P95 latency and cost per request, then pick the cheapest model that clears the bar. Consider a cascade if the small model fails only on a recognisable slice." },
      { q: "When would you self-host an open-weight model?", a: "When data can't leave your infrastructure, when volume is high enough that GPU cost beats API cost, or when you need fine-tuning or control the API doesn't offer. The cost is operations work: serving, scaling, upgrades." },
    ],
    exercise: { task: "Pick 30 real questions from a domain you know. Run them through two models of different sizes with the same prompt. Score answers 0/1 by hand and record latency and token counts.", criteria: ["A table of accuracy, P50 and P95 latency, and cost per 1,000 calls per model", "A one-paragraph recommendation that names the trade-off"] },
  },
  "f1-prompt-caching-and-token-pricing": {
    hook: "If every request starts with the same 5,000-token system prompt, you're paying for it again and again unless you cache it.",
    summary: "Providers price **input**, **output** and often **cached input** tokens differently. **Prompt caching** stores the processed form of a repeated prompt prefix, so later calls that start with the same prefix are cheaper and faster. To benefit, put stable content (instructions, tool definitions, reference documents) first and variable content (the user question, retrieved chunks) last.",
    concepts: ["Output tokens usually cost several times more than input tokens", "Caching works on an exact prefix match, so ordering matters", "Caches expire after a short time, so they help most with steady traffic", "Batch APIs give discounts for work that can wait"],
    diagram: "flowchart LR\n  A[System prompt + tools: stable] --> B[Few-shot examples: stable] --> C[Retrieved chunks: varies] --> D[User question: varies]\n  A -.cached prefix.- B",
    pitfalls: ["Putting a timestamp or user name at the top of the prompt, which breaks the cache for everyone", "Forgetting that long outputs, not long inputs, often dominate the bill"],
    quiz: { q: "Where should the user's question go to make the most of prompt caching?", options: ["At the very start", "At the end, after the stable instructions", "In the middle of the system prompt", "Anywhere, caching ignores order"], answer: 1, why: "Caching matches a fixed prefix, so variable parts belong at the end." },
    questions: [{ q: "Your RAG bill doubled after a prompt change. What do you check first?", a: "Token counts per request before and after: did the system prompt or number of retrieved chunks grow, did output length grow, and did the change break prompt caching by adding variable text near the start?" }],
    exercise: { task: "Take a RAG-style prompt and reorder it so all stable parts come first. Using your provider's usage fields, send the same prefix 10 times with different questions and log cached versus uncached input tokens.", criteria: ["Log shows cached tokens on calls 2 to 10", "A short note on the cost difference per 1,000 calls"] },
  },

  "node:F2": {
    why: "Prompts are your interface to the model, and structured output is how the model talks back to your code. Agents and evals both depend on this.",
    project: { title: "Reliable extractor", task: "Build a function that turns a messy job posting into a JSON object (title, company, location, skills, salary range or null) using a schema, validates it with Pydantic, and retries once with the validation error when parsing fails.", criteria: ["Passes on 20 real postings", "Logs every retry with the reason", "Never returns invalid JSON to the caller"] },
  },
  "f2-system-vs-user-prompts": {
    hook: "The system prompt is the job description. The user prompt is today's task.",
    summary: "Chat models take a list of messages with roles. The **system** message sets lasting behaviour: role, rules, tone, output format. **User** messages carry the request, and **assistant** messages hold earlier replies. Keep policy in the system prompt and data in user messages so you can change one without touching the other.",
    concepts: ["Roles: system, user, assistant (and tool results in agent loops)", "System prompts are not a security boundary: user text can still try to override them", "Put retrieved documents in a clearly marked block, not in the instructions", "Version your prompts like code"],
    quiz: { q: "Where should \"Always answer in JSON matching this schema\" go?", options: ["In each user message", "In the system prompt", "In the retrieved documents", "In the model name"], answer: 1, why: "It's a lasting rule for every turn, so it belongs in the system prompt." },
  },
  "f2-few-shot-prompting": {
    hook: "Showing the model two good examples often beats three paragraphs of instructions.",
    summary: "**Few-shot prompting** puts a handful of input-output examples in the prompt so the model copies the pattern: format, tone, level of detail, edge-case handling. Choose examples that are varied and representative, and for RAG or classification, examples can be retrieved dynamically to match the current input.",
    concepts: ["Zero-shot vs one-shot vs few-shot", "Examples teach format more reliably than prose", "Dynamic few-shot: retrieve the most similar examples per request", "Too many similar examples can make output repetitive"],
    quiz: { q: "Your classifier keeps returning labels in the wrong format. What's the quickest fix?", options: ["Fine-tune the model", "Add two or three examples showing the exact output format", "Increase temperature", "Switch to a bigger context window"], answer: 1, why: "Examples are the cheapest way to pin down output format." },
  },
  "f2-structured-outputs-and-json-schema": {
    hook: "Your backend can't parse \"Sure! Here's the JSON you asked for:\". Structured outputs fix that.",
    summary: "**Structured outputs** constrain the model to produce data that matches a schema, usually JSON Schema, instead of free text. Most providers now offer a mode that guarantees valid JSON for a given schema. In Python you typically define the schema with **Pydantic**, pass it to the API, and get a typed object back. It's the foundation for extraction pipelines, LLM-as-a-judge scores and tool calling.",
    concepts: ["JSON Schema describes fields, types, enums and required keys", "Pydantic models generate the schema and validate the result", "Use enums for categories and nullable fields for \"not found\"", "Valid JSON can still contain wrong values: validate meaning, not just shape"],
    example: { text: "Extracting a typed object with a Pydantic schema (OpenAI-style SDK shown; other SDKs are similar):", code: "from pydantic import BaseModel\nfrom typing import Literal, Optional\n\nclass Ticket(BaseModel):\n    category: Literal[\"billing\", \"bug\", \"feature\", \"other\"]\n    priority: Literal[\"low\", \"medium\", \"high\"]\n    summary: str\n    order_id: Optional[str] = None\n\nresp = client.responses.parse(\n    model=MODEL,\n    input=[{\"role\": \"system\", \"content\": \"Classify the support ticket.\"},\n           {\"role\": \"user\", \"content\": ticket_text}],\n    text_format=Ticket,\n)\nticket: Ticket = resp.output_parsed" },
    pitfalls: ["Free-text fields where an enum would do, which makes downstream code fragile", "Forcing a value when the source has none: allow null so the model doesn't invent one", "Huge nested schemas that hurt accuracy; split into steps instead"],
    quiz: { q: "The source text has no order number. How should the schema handle it?", options: ["Make order_id required so the model must fill it", "Make order_id optional or nullable", "Remove the field", "Ask for a random ID"], answer: 1, why: "A required field pushes the model to invent a value. Nullable lets it say \"not present\"." },
    questions: [
      { q: "What's the difference between JSON mode and schema-constrained structured output?", a: "JSON mode only promises syntactically valid JSON. Schema-constrained output also enforces your fields, types and enums, so you can parse straight into a typed object." },
      { q: "How do you handle a value that is valid JSON but wrong?", a: "Add semantic validation after parsing (ranges, cross-field rules, lookups against your database), and on failure either retry with the error message or route to a human or a fallback." },
    ],
    exercise: { task: "Write a Pydantic schema for a resume (name, years of experience, skills list, last three roles). Extract it from five resumes with structured output and compare against what you'd write by hand.", criteria: ["All five parse without errors", "Field-level accuracy reported per resume", "At least one field uses an enum or Literal"] },
  },
  "f2-output-validation-and-retries": {
    hook: "LLMs fail in ways APIs don't. Plan for a bad response on every call.",
    summary: "Treat every model response as untrusted input. **Validate** it (schema, ranges, business rules), and when it fails, **retry with feedback**: send the validation error back so the model can fix its own output. Cap retries, log every failure, and have a fallback (default value, simpler model, human review) so one bad response never crashes the pipeline.",
    concepts: ["Layers: parse, schema validation, semantic validation", "Retry with the error message is more effective than a blind retry", "Separate transient API errors (back off and retry) from bad content (re-prompt)", "Track retry rate as a quality metric"],
    diagram: "flowchart LR\n  A[Call model] --> B{Valid?}\n  B -- yes --> C[Return]\n  B -- no, tries left --> D[Add error to prompt] --> A\n  B -- no, out of tries --> E[Fallback or human review]",
    pitfalls: ["Infinite retry loops that burn tokens", "Silently swallowing failures so bad data reaches users", "Retrying non-idempotent side effects (see A2 Idempotency)"],
    quiz: { q: "A response fails schema validation. What's the most effective retry?", options: ["Send the identical request again", "Send the request plus the validation error and ask for a corrected answer", "Lower max tokens", "Switch the response to plain text"], answer: 1, why: "Feedback tells the model exactly what to fix, so the second try usually succeeds." },
    questions: [{ q: "Design the error handling for an LLM step inside a batch job processing 100k documents.", a: "Validate each output, retry with feedback up to two times, back off on rate-limit errors, write failures to a dead-letter table with the input and error, report failure and retry rates, and make the job resumable so a crash doesn't redo finished work." }],
    exercise: { task: "Wrap your extractor from the F2 project in a `call_with_validation(fn, schema, max_retries=2)` helper. Feed it 10 deliberately tricky inputs.", criteria: ["Retries include the validation error in the prompt", "Gives up cleanly after max retries with a logged reason", "Unit tests mock the model to cover success, fix-on-retry and give-up paths"] },
  },
};
