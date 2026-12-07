// AI Agent vs AI Workflow — engine data & pure logic.
// Original content; no external author, brand, URL, or copyright references.

export const HEADLINE = {
  agent: 'AI Agents make decisions and act autonomously.',
  workflow: 'AI Workflows follow predefined steps to complete a task reliably.',
};

export const CONCEPT = {
  agent: 'An AI system that can perceive, reason, make decisions, and use tools to achieve a goal autonomously.',
  workflow: 'A predefined sequence of steps where LLMs or tools are executed in a fixed order to complete a specific task.',
};

export const ROWS = [
  { n: 1, label: 'Concept', icon: '💡' },
  { n: 2, label: 'Architecture', icon: '🏗️' },
  { n: 3, label: 'Execution Flow', icon: '⚙️' },
  { n: 4, label: 'Runtime', icon: '⏱️' },
];

export const AGENT_ARCH = {
  input: 'User goal',
  core: 'AI Agent',
  coreSub: 'Planner + Reasoner',
  memory: 'Memory',
  memorySub: 'short-term / long-term',
  tools: ['APIs', 'Databases', 'Code / CLI', 'Web search'],
};

export const WORKFLOW_ARCH = {
  orchestrator: 'Workflow orchestrator',
  orchestratorSub: 'e.g. LangChain, Airflow, Step Functions',
  chain: [
    { label: 'Input', sub: null },
    { label: 'Step 1', sub: 'LLM / tool' },
    { label: 'Step 2', sub: 'LLM / tool' },
    { label: 'Step 3', sub: 'LLM / tool' },
    { label: 'Step N', sub: 'LLM / tool' },
    { label: 'Output', sub: null },
  ],
};

export const AGENT_LOOP = [
  { n: 1, label: 'Perceive', desc: 'input + context' },
  { n: 2, label: 'Plan', desc: 'decide next step' },
  { n: 3, label: 'Act', desc: 'use tools' },
  { n: 4, label: 'Observe', desc: 'result + feedback' },
];

export const WORKFLOW_CHAIN = [
  { label: 'Trigger', sub: 'event / API' },
  { label: 'Execute', sub: 'step 1' },
  { label: 'Execute', sub: 'step 2' },
  { label: 'Execute', sub: 'step N' },
  { label: 'Final output', sub: null },
];

export const RUNTIMES = {
  agent: {
    label: 'Runs in an agent framework',
    items: ['LangChain', 'LangGraph', 'AutoGen', 'CrewAI'],
    traits: ['State', 'Memory', 'Tool access', 'Autonomy'],
  },
  workflow: {
    label: 'Runs in a workflow / orchestration platform',
    items: ['LangChain (chains)', 'Apache Airflow', 'AWS Step Functions', 'Prefect'],
    traits: ['Fixed steps', 'Deterministic', 'Retry & error handling', 'Scheduling'],
  },
};

export const DECISION_TEST =
  'Can you write the steps in pseudocode without an LLM? If yes → build a workflow. If no → consider an agent.';

export const WHEN = {
  workflow: ['Deterministic steps', 'Known failure modes', 'Predictable inputs and outputs'],
  agent: ['Ambiguous goals', 'Dynamic tool selection', 'Multi-step reasoning with branching'],
};

export const MISTAKE = 'Using an agent for a task that is really an if/else chain with API calls.';
