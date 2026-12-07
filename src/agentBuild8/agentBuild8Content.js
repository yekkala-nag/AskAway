// Build an AI Agent: 8 Steps — engine data & pure logic.
// Original content; no external author, brand, URL, or copyright references.

export const STEPS8 = [
  {
    n: 1,
    title: 'Define Purpose & Scope',
    short: 'Pin down what the agent is for before touching any model.',
    items: ['Use case', 'User needs', 'Success criteria', 'Constraints'],
    note: 'A scoped agent has a written definition of done. An unscoped one grows until it does nothing well.',
  },
  {
    n: 2,
    title: 'System Prompt Design',
    short: 'Write the contract: goals, persona, instructions, guardrails.',
    items: ['Goals', 'Role / persona', 'Instructions', 'Guardrails'],
    note: 'Everything the agent must consistently do belongs in the prompt — not in hope, not in a rules doc nobody reads.',
  },
  {
    n: 3,
    title: 'Choose LLM',
    short: 'Score candidates on the dimensions that actually break your use case.',
    items: ['Base model', 'Reasoning (effort levels)', 'Context window', 'Cost / latency'],
    note: 'Reasoning effort is a dial: raise it for hard steps, lower it for cheap classification turns.',
  },
  {
    n: 4,
    title: 'Tools & Integrations',
    short: 'Give the agent narrow, well-described ways to act.',
    items: ['Simple (local)', 'API (web, apps, data)', 'MCP server', 'AI agent as a tool', 'Custom functions'],
    note: 'Tools are how a model stops talking and starts doing. A vague description produces a wrong call.',
  },
  {
    n: 5,
    title: 'Memory Systems',
    short: 'Decide what the agent remembers, and for how long.',
    items: ['Episodic (conversation)', 'Working memory', 'Vector database', 'SQL / structured DB', 'File storage'],
    note: 'Match the store to the access pattern: conversation windows, working scratch space, semantic recall, structured facts.',
  },
  {
    n: 6,
    title: 'Orchestration',
    short: 'Control how work routes, triggers, and fails.',
    items: ['Routes / workflows', 'Triggers', 'Parameters', 'Message queues', 'Agent-to-agent', 'Error handling'],
    note: 'Retries, handoffs, and dead-letter handling live here — this is the difference between a demo and a service.',
  },
  {
    n: 7,
    title: 'User Interface',
    short: 'Put the agent where the work already happens.',
    items: ['Chat interface', 'Web app', 'API endpoint', 'Slack / Discord bot'],
    note: 'The interface sets expectations: streaming chat feels conversational, an API endpoint needs a stable contract.',
  },
  {
    n: 8,
    title: 'Testing & Evals',
    short: 'Measure, then iterate — never ship on vibes.',
    items: ['Unit tests', 'Latency testing', 'Quality metrics', 'Iterate & improve'],
    note: 'A golden set of real queries catches regressions unit tests never will. Re-run it on every prompt or model change.',
  },
];

export const PLATFORM_CATEGORIES = [
  { id: 'consumer', label: 'Consumer AI Agents', color: '#3F7A56' },
  { id: 'coding', label: 'Agentic Coding Tools', color: '#3A9B9F' },
  { id: 'nocode', label: 'No-Code Builders', color: '#9B89C4' },
  { id: 'frameworks', label: 'Development Frameworks', color: '#C47A6A' },
];

export const PLATFORMS = [
  { category: 'consumer', product: 'ChatGPT', vendor: 'OpenAI', llm: 'GPT-5.6', deployment: 'Cloud', features: 'Custom GPTs, voice, vision, memory, Images 2.0 integration', bestFor: 'General purpose assistant, creative work' },
  { category: 'consumer', product: 'Claude', vendor: 'Anthropic', llm: 'Opus 5', deployment: 'Cloud', features: 'Projects, artifacts, Cowork, 1M context', bestFor: 'Research, writing, coding' },
  { category: 'consumer', product: 'Perplexity', vendor: '', llm: 'Multiple', deployment: 'Cloud', features: 'Search-first, citations, Comet browser', bestFor: 'Research assistant, fact-checking' },
  { category: 'coding', product: 'Cursor', vendor: '', llm: 'Composer, any', deployment: 'Local + Cloud', features: 'Full IDE, cloud agents, multi-file editing', bestFor: 'Professional developers, complex projects' },
  { category: 'coding', product: 'Windsurf', vendor: 'Cognition', llm: 'SWE-1.6', deployment: 'Local + Cloud', features: 'Codemaps, agentic editing, codebase awareness', bestFor: 'Team development, large codebases' },
  { category: 'coding', product: 'Claude Code', vendor: 'Anthropic', llm: 'Claude 5', deployment: 'Local + Cloud', features: 'Terminal-native, agent teams, autonomous coding', bestFor: 'CLI workflows, automation scripts' },
  { category: 'nocode', product: 'Lindy', vendor: '', llm: 'Multiple', deployment: 'Cloud', features: '1,000+ integrations, natural language workflows', bestFor: 'Business automation, non-technical teams' },
  { category: 'nocode', product: 'Zapier Agents', vendor: '', llm: 'Multiple', deployment: 'Cloud', features: 'Human-in-loop, 9,000+ apps', bestFor: 'Team workflows, approvals needed' },
  { category: 'nocode', product: 'n8n', vendor: '', llm: 'Multiple', deployment: 'Cloud / both', features: '500+ integrations, self-host, open source', bestFor: 'Technical teams, data privacy needs' },
  { category: 'frameworks', product: 'LangGraph', vendor: '', llm: 'Any', deployment: 'Local / cloud', features: 'Graph-based flows, state management, cycles', bestFor: 'Complex workflows, production apps' },
  { category: 'frameworks', product: 'CrewAI', vendor: '', llm: 'Any', deployment: 'Local / cloud', features: 'Role-based, 40+ integrations, task delegation', bestFor: 'Multi-agent teams, autonomous systems' },
  { category: 'frameworks', product: 'LlamaIndex', vendor: '', llm: 'Any', deployment: 'Local / cloud', features: 'RAG-first, data connectors, query engines', bestFor: 'Knowledge-intensive apps, document Q&A' },
];

// Pure helper: group the flat platform list under its four categories, in order.
export function platformsByCategory() {
  return PLATFORM_CATEGORIES.map((c) => ({
    ...c,
    rows: PLATFORMS.filter((p) => p.category === c.id),
  }));
}
