// 10 Steps: Build an AI Chatbot Agent — engine data & pure logic.
// Content is original; no external author, source, or link references.

export const STEPS = [
  {
    n: 1,
    title: "Define the agent's purpose",
    short: "Decide what the agent should actually do before touching any model.",
    details: "Start with the business problem, not the LLM. Write down the jobs the agent owns and the jobs it must hand off.",
    examples: ["Customer support", "Banking assistant", "Coding assistant", "Sales agent", "E-commerce assistant", "HR assistant", "Document Q&A"],
    rule: "Don't start by choosing an LLM. Start with the business problem.",
  },
  {
    n: 2,
    title: "Choose the LLM",
    short: "Pick a model on the dimensions that actually break your use case.",
    details: "The LLM becomes the reasoning and generation engine of your agent. Score candidates on accuracy, cost, context window, latency, structured-output support, and tool-calling support.",
    examples: ["Accuracy", "Cost", "Context window", "Latency", "Structured output support", "Tool / function-calling support"],
    rule: "A model that fails on one required dimension is not a candidate, regardless of quality elsewhere.",
  },
  {
    n: 3,
    title: "Create the system prompt",
    short: "Write down the agent's contract: who it is, what it may do, how it answers.",
    details: "Define role, goals, response format, rules, available tools, and the escalation policy. This is the contract the rest of the stack enforces.",
    examples: ["Role", "Goals", "Response format", "Rules", "Available tools", "Escalation policy"],
    rule: "If a behavior matters, it belongs in the system prompt — not in hope.",
  },
  {
    n: 4,
    title: "Add conversation memory",
    short: "Without memory the agent forgets the user between turns.",
    details: "Store the appropriate conversation or session data in a database or cache. Choose a window (last N exchanges), a summary policy, and a retention limit so memory cannot grow without bound.",
    examples: ["Buffer window (last N turns)", "Summarized history", "Session store with TTL", "Persistent user memory"],
    rule: "Unbounded memory is a cost bug and a context-overflow bug wearing a feature costume.",
  },
  {
    n: 5,
    title: "Add RAG for private knowledge",
    short: "Ground answers in documents the model was never trained on.",
    details: "Two phases. Index: documents → parsing → chunking → embeddings → vector database. Retrieve: question → embedding → vector search → relevant chunks → LLM with context → grounded answer.",
    examples: ["Parse & clean", "Chunk", "Embed", "Vector search", "Top-k retrieval", "Grounded generation"],
    rule: "RAG lets the agent answer from your organisation's own knowledge without fine-tuning.",
  },
  {
    n: 6,
    title: "Give the agent tools",
    short: "Tools let the agent act, not just talk.",
    details: "Expose narrow, well-described functions the model can call. The LLM decides which tool to use from the user's request plus the tool descriptions.",
    examples: ["search_products()", "get_order_status()", "create_ticket()", "lookup_account()"],
    rule: "A tool with a vague description is a wrong tool call waiting to happen.",
  },
  {
    n: 7,
    title: "Implement tool / function calling",
    short: "Route the call through your backend, never straight to the database.",
    details: "User query → LLM decides to call a tool → tool call with arguments → backend API executes → database returns → LLM generates the response from the result.",
    examples: ["Argument validation", "Permission check", "Execution in backend", "Result returned to model"],
    rule: "The LLM must not access your database directly. The backend executes tool calls and validates results.",
  },
  {
    n: 8,
    title: "Add guardrails",
    short: "Stop the agent from taking the actions you would not take yourself.",
    details: "Every request passes permission check → tool validation → human confirmation for risky actions → tool execution with limits → safe response.",
    examples: ["Deleting data", "Unauthorised purchases", "Exposing sensitive information", "Calling arbitrary APIs", "Destructive actions", "Generating unsafe content"],
    rule: "Guardrails run before execution, not as a review of what already happened.",
  },
  {
    n: 9,
    title: "Add human-in-the-loop",
    short: "High-risk actions wait for a human; everything else runs automatically.",
    details: "Risk check on each action. Low risk executes automatically. High risk (payments, account deletion, large purchases) routes to human approval, then executes.",
    examples: ["Payments", "Account deletion", "Large purchases", "External communications"],
    rule: "Reserve approval for actions that are expensive to reverse.",
  },
  {
    n: 10,
    title: "Add observability",
    short: "Track enough to explain why the agent did what it did.",
    details: "Log queries, retrieved documents, tool calls, latency, token usage, responses, errors, and safety violations. This is how you debug a bad answer or a poor decision.",
    examples: ["User queries", "Retrieved documents", "Tool calls", "LLM latency", "Token usage", "Errors", "Safety violations"],
    rule: "No trace, no root cause — you are debugging by guesswork.",
  },
];

export const INDEX_PHASES = [
  { step: "Documents", desc: "Raw files to ingest" },
  { step: "Parsing", desc: "Extract text & structure" },
  { step: "Chunking", desc: "Split to retrieval sizes" },
  { step: "Embeddings", desc: "Vector representations" },
  { step: "Vector DB", desc: "Index for search" },
];

export const RETRIEVE_PHASES = [
  { step: "Question", desc: "User query arrives" },
  { step: "Embedding", desc: "Query → vector" },
  { step: "Vector search", desc: "Nearest neighbours" },
  { step: "Relevant chunks", desc: "Top-k context" },
  { step: "LLM + context", desc: "Generate grounded answer" },
];

export const GUARDRAIL_FLOW = [
  { step: "Permission check", desc: "Is the action allowed?" },
  { step: "Tool validation", desc: "Is the tool safe to use?" },
  { step: "Human confirmation", desc: "Required for risky actions" },
  { step: "Tool execution", desc: "With permissions and limits" },
  { step: "Safe response", desc: "Output passes final checks" },
];

export const COMPLETE_ARCH = {
  label: "Complete architecture",
  lanes: [
    { label: "User", kind: "entry" },
    { label: "Chat UI", kind: "plain" },
    { label: "Backend API", kind: "plain" },
    { label: "Authentication / Session", kind: "plain" },
    { label: "Agent / LLM", kind: "core" },
  ],
  branches: [
    { label: "RAG", sub: "retrieve knowledge", store: "Vector DB", storeSub: "knowledge base" },
    { label: "Tools / APIs", sub: "take actions", store: "Application DB", storeSub: "data" },
    { label: "Memory", sub: "conversation data", store: "Conversation DB", storeSub: "memory store" },
  ],
  tail: [
    { label: "Guardrails / Validation", kind: "guard" },
    { label: "Human approval", sub: "for high-risk actions only", kind: "human" },
    { label: "Final response", kind: "exit" },
  ],
};

export const PROD_ARCH = {
  label: "Production architecture",
  lanes: [
    { label: "User", kind: "entry" },
    { label: "React UI / Chat UI", kind: "plain" },
    { label: "API Gateway", kind: "plain" },
    { label: "Authentication + Rate limit", kind: "plain" },
    { label: "Agent service", kind: "core" },
  ],
  branches: [
    { label: "LLM", sub: "inference", store: null },
    { label: "Memory DB", sub: "session", store: null },
    { label: "RAG", sub: "vector DB", store: null },
    { label: "Tools", sub: "APIs", store: null },
  ],
  tail: [
    { label: "Guardrails", sub: "safety, policy, validation", kind: "guard" },
    { label: "Human approval", sub: "for high-risk actions only", kind: "human" },
    { label: "Final response", kind: "exit" },
  ],
};

export const FORMULA_PARTS = [
  { part: "LLM", desc: "The reasoning engine" },
  { part: "Instructions", desc: "System prompt" },
  { part: "Memory", desc: "Conversation and session state" },
  { part: "Tools", desc: "APIs the agent may call" },
  { part: "Knowledge", desc: "RAG / database grounding" },
  { part: "Guardrails", desc: "Safety and policy checks" },
  { part: "Human-in-the-loop", desc: "For risky actions" },
  { part: "Evaluation & observability", desc: "Traces, metrics, alerts" },
];

export const CHATBOT_VS_AGENT = [
  { dim: "Decides what to do", chatbot: "Follows a scripted flow", agent: "Chooses the action or tool" },
  { dim: "Executes tasks", chatbot: "Mostly replies with text", agent: "Runs tasks under controlled permissions" },
  { dim: "Uses tools", chatbot: "Rare or none", agent: "Calls APIs, databases, services" },
  { dim: "Needs knowledge base", chatbot: "Optional", agent: "Typically required (RAG)" },
  { dim: "Needs guardrails", chatbot: "Helpful", agent: "Mandatory" },
];

export function riskVerdict(action) {
  // Pure helper: classify an action for human-in-the-loop routing.
  const high = ["payment", "delete", "refund", "purchase", "transfer", "close account"];
  const text = String(action || "").toLowerCase();
  const hit = high.find((k) => text.includes(k));
  return hit
    ? { risk: "high", route: "Human approval required", keyword: hit }
    : { risk: "low", route: "Execute automatically", keyword: null };
}

export function indexCostEstimate(chunks, embedMsPerChunk = 4) {
  // Pure helper: index build time estimate from chunk count.
  if (!Number.isFinite(chunks) || chunks < 0) return { chunks: 0, ms: 0, minutes: 0 };
  const ms = Math.round(chunks * embedMsPerChunk);
  return { chunks, ms, minutes: +(ms / 60000).toFixed(1) };
}
