import React, { useState, useId } from 'react';
import * as Primitives from '../components/layout/Primitives.jsx';
import { Hero, Table, CodeBlock } from '../components/ui/Content.jsx';
import { Card, Badge, Callout, Input } from '../components/ui/Core.jsx';
import CreationStudio from '../aiGenTools/CreationStudio.jsx';
import { CREATION_TYPES } from '../aiGenTools/creationTypes.js';
import {
  STEPS,
  INDEX_PHASES,
  RETRIEVE_PHASES,
  GUARDRAIL_FLOW,
  COMPLETE_ARCH,
  PROD_ARCH,
  FORMULA_PARTS,
  CHATBOT_VS_AGENT,
  riskVerdict,
  indexCostEstimate,
} from './chatbotAgentStepsContent.js';

const { Container, Grid, Stack, Flex } = Primitives;

const TEAL = '#3A9B9F';
const PURPLE = '#9B89C4';
const ORANGE = '#C47A6A';

const SUBTABS = [
  { id: 'steps', icon: '🔟', label: '1. The 10 Steps', desc: 'Purpose → observability' },
  { id: 'architecture', icon: '🏛️', label: '2. Architecture', desc: 'Complete + production' },
  { id: 'studio', icon: '🎨', label: '3. AI Studio', desc: 'Generate the 6 artifacts' },
  { id: 'formula', icon: '🧮', label: '4. Formula & Routing', desc: 'What an agent is made of' },
];

const KIND_STYLE = {
  entry: { fill: '#F1F3F5', stroke: '#D1D5DB' },
  plain: { fill: '#FFFFFF', stroke: '#D1D5DB' },
  core: { fill: '#EFF8F8', stroke: TEAL, width: 2 },
  guard: { fill: '#FDF0EB', stroke: ORANGE },
  human: { fill: '#F1EDF9', stroke: PURPLE },
  exit: { fill: '#E6F4F1', stroke: TEAL },
};

function ArchDiagram({ arch }) {
  const uid = useId().replace(/:/g, '');
  const MAIN_X = 24;
  const MAIN_W = 216;
  const BOX_H = 42;
  const GAP = 14;
  const BRANCH_X0 = 300;
  const TOTAL_W = 940;
  const laneYs = arch.lanes.map((_, i) => 14 + i * (BOX_H + GAP));
  const branchY = laneYs[laneYs.length - 1];
  const n = arch.branches.length;
  const bw = Math.floor((TOTAL_W - BRANCH_X0 - (n - 1) * 10) / n);
  const hasStore = arch.branches.some((b) => b.store);
  const storeH = 36;
  const areaH = BOX_H + (hasStore ? 10 + storeH : 0);
  const tailY0 = branchY + areaH + 26;
  const height = tailY0 + arch.tail.length * (BOX_H + GAP) + 8;

  const box = (x, y, w, label, sub, kind) => {
    const st = KIND_STYLE[kind] || KIND_STYLE.plain;
    return (
      <g key={`${label}-${x}-${y}`}>
        <rect x={x} y={y} width={w} height={BOX_H} rx={8} fill={st.fill} stroke={st.stroke} strokeWidth={st.width || 1.4} />
        <text x={x + w / 2} y={sub ? y + 18 : y + 26} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1A1D26">{label}</text>
        {sub && <text x={x + w / 2} y={y + 33} textAnchor="middle" fontSize="10" fill="#6B7280">{sub}</text>}
      </g>
    );
  };

  return (
    <svg viewBox={`0 0 ${TOTAL_W} ${height}`} width="100%" role="img"
      aria-label={`${arch.label}: ${arch.lanes.map((l) => l.label).join(' then ')}, then branches and final response`}
      style={{ display: 'block', background: '#FAFBFC', border: '1px solid #E5E7EB', borderRadius: '12px' }}>
      <defs>
        <marker id={`ar-${uid}`} viewBox="0 0 10  10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#9CA3AF" />
        </marker>
      </defs>

      <text x={TOTAL_W - 16} y={22} textAnchor="end" fontSize="12" fontWeight="700" fill="#6B7280">{arch.label.toUpperCase()}</text>

      {arch.lanes.map((lane, i) => (
        <g key={lane.label}>
          {box(MAIN_X, laneYs[i], MAIN_W, lane.label, lane.sub, lane.kind)}
          {i > 0 && (
            <line x1={MAIN_X + MAIN_W / 2} y1={laneYs[i] - GAP} x2={MAIN_X + MAIN_W / 2} y2={laneYs[i] - 2}
              stroke="#9CA3AF" strokeWidth="1.6" markerEnd={`url(#ar-${uid})`} />
          )}
        </g>
      ))}

      {arch.branches.map((b, i) => {
        const x = BRANCH_X0 + i * (bw + 10);
        return (
          <g key={b.label}>
            <line x1={MAIN_X + MAIN_W} y1={branchY + BOX_H / 2} x2={x - 2} y2={branchY + BOX_H / 2}
              stroke="#9CA3AF" strokeWidth="1.4" markerEnd={`url(#ar-${uid})`} />
            {box(x, branchY, bw, b.label, b.sub, 'plain')}
            {b.store && (
              <g>
                <rect x={x} y={branchY + BOX_H + 10} width={bw} height={storeH} rx={8}
                  fill="#FFFFFF" stroke="#9CA3AF" strokeDasharray="4 3" />
                <text x={x + bw / 2} y={branchY + BOX_H + 26} textAnchor="middle" fontSize="11" fontWeight="700" fill="#374151">{b.store}</text>
                <text x={x + bw / 2} y={branchY + BOX_H + 40} textAnchor="middle" fontSize="9.5" fill="#6B7280">{b.storeSub}</text>
              </g>
            )}
          </g>
        );
      })}

      {arch.tail.map((t, i) => {
        const y = tailY0 + i * (BOX_H + GAP);
        return (
          <g key={t.label}>
            {box(MAIN_X, y, MAIN_W, t.label, t.sub, t.kind)}
            <line x1={MAIN_X + MAIN_W / 2} y1={i === 0 ? branchY + areaH + 2 : y - GAP}
              x2={MAIN_X + MAIN_W / 2} y2={y - 2}
              stroke="#9CA3AF" strokeWidth="1.6" markerEnd={`url(#ar-${uid})`} />
          </g>
        );
      })}
    </svg>
  );
}

function PhaseFlow({ title, phases, color }) {
  return (
    <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
      <h4 style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: '#1A1D26' }}>{title}</h4>
      <Flex gap="8px" wrap>
        {phases.map((p, i) => (
          <React.Fragment key={p.step}>
            <span style={{
              padding: '7px 11px', borderRadius: '8px', background: '#FFFFFF',
              border: `1px solid ${color}`, fontSize: '0.75rem', color: '#1A1D26',
              textAlign: 'center', minWidth: '96px',
            }}>
              <strong style={{ display: 'block', fontSize: '0.72rem' }}>{p.step}</strong>
              <span style={{ color: '#6B7280', fontSize: '0.66rem' }}>{p.desc}</span>
            </span>
            {i < phases.length - 1 && <span style={{ color: '#9CA3AF', alignSelf: 'center' }}>→</span>}
          </React.Fragment>
        ))}
      </Flex>
    </Card>
  );
}

function RiskRouter() {
  const [action, setAction] = useState('refund a payment of $400');
  const verdict = riskVerdict(action);
  const high = verdict.risk === 'high';
  return (
    <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
      <h4 style={{ margin: '0 0 6px 0', fontSize: '0.9rem' }}>🎛️ Risk router — human-in-the-loop</h4>
      <p style={{ margin: '0 0 12px', color: '#6B7280', fontSize: '0.78rem' }}>
        Type an action. High-risk actions wait for human approval; everything else executes automatically.
      </p>
      <Input
        value={action}
        onChange={(e) => setAction(e.target.value)}
        aria-label="Action to classify"
        placeholder="e.g. delete account, check order status"
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '14px', flexWrap: 'wrap' }}>
        <Badge variant="default" style={{ background: high ? '#F1EDF9' : '#E6F4F1', color: high ? '#5B4B8A' : '#1A6B6E', fontSize: '0.72rem', padding: '4px 10px' }}>
          {high ? 'HIGH RISK' : 'LOW RISK'}
        </Badge>
        <span style={{ fontSize: '0.8rem', color: '#374151' }}>{verdict.route}</span>
        {verdict.keyword && <span style={{ fontSize: '0.72rem', color: '#6B7280' }}>matched: “{verdict.keyword}”</span>}
      </div>
    </Card>
  );
}

function IndexCostSim() {
  const [chunks, setChunks] = useState(5000);
  const est = indexCostEstimate(chunks);
  return (
    <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
      <h4 style={{ margin: '0 0 6px 0', fontSize: '0.9rem' }}>📐 Index build estimate</h4>
      <p style={{ margin: '0 0 12px', color: '#6B7280', fontSize: '0.78rem' }}>
        Chunk count drives embed time. Move the slider to see how long indexing takes at 4 ms per chunk.
      </p>
      <label style={{ display: 'grid', gap: '6px', fontSize: '0.76rem', color: '#374151' }}>
        Chunks: <strong>{chunks.toLocaleString()}</strong>
        <input
          type="range" min="500" max="50000" step="500" value={chunks}
          onChange={(e) => setChunks(Number(e.target.value))}
          aria-label="Chunk count"
          style={{ accentColor: TEAL }}
        />
      </label>
      <div style={{ display: 'flex', gap: '18px', marginTop: '12px', flexWrap: 'wrap' }}>
        <Metric value={`${est.ms.toLocaleString()} ms`} label="Embed time" />
        <Metric value={`${est.minutes} min`} label="Wall clock" color={TEAL} />
        <Metric value={`${(est.chunks * 0.001).toFixed(1)}k`} label="Vectors stored" color={PURPLE} />
      </div>
      <p style={{ margin: '12px 0 0', fontSize: '0.68rem', color: '#9CA3AF' }}>
        Illustrative linear estimate — real throughput depends on provider and batch size.
      </p>
    </Card>
  );
}

function Metric({ value, label, color }) {
  return (
    <div>
      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: color || '#1A1D26', lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontSize: '0.68rem', color: '#6B7280' }}>{label}</div>
    </div>
  );
}

export default function ChatbotAgentStepsTab() {
  const [active, setActive] = useState('steps');
  const [openStep, setOpenStep] = useState(1);

  const riskColumns = [
    { key: 'dim', header: 'Dimension' },
    { key: 'chatbot', header: 'Chatbot', render: (v) => <span style={{ color: '#6B7280' }}>{v}</span> },
    { key: 'agent', header: 'AI agent', render: (v) => <span style={{ color: TEAL, fontWeight: 600 }}>{v}</span> },
  ];

  return (
    <div style={{ paddingBottom: 'var(--ds-space-12)' }}>
      <Hero
        moduleId="agents_frameworks"
        moduleLabel="Agent Systems & Frameworks [10 Steps]"
        title="10 Steps to Build an AI Chatbot Agent"
        description="Define the purpose, choose the model, write the contract, add memory, ground it with RAG, give it tools, route calls through the backend, add guardrails, keep humans in the loop, and trace everything. Then generate images, tables, graphs, code, animations, and workflows for it with AI."
        metrics={[
          { label: 'Steps from purpose to observability', value: '10' },
          { label: 'Architectures (complete + production)', value: '2' },
          { label: 'AI-generated artifact types', value: '6' },
        ]}
      />

      <Container size="wide">
        <div style={{
          display: 'flex', gap: 'var(--ds-space-2)', marginBottom: 'var(--ds-space-6)',
          background: 'var(--ds-color-bg-surface)', padding: 'var(--ds-space-2)',
          borderRadius: 'var(--ds-radius-lg)', border: '1px solid var(--ds-color-border-subtle)',
          overflowX: 'auto',
        }}>
          {SUBTABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              style={{
                flex: 1, minWidth: '180px',
                padding: 'var(--ds-space-3) var(--ds-space-4)',
                borderRadius: 'var(--ds-radius-md)', border: 'none',
                background: active === tab.id ? TEAL : 'transparent',
                color: active === tab.id ? '#FFFFFF' : 'var(--ds-color-text-secondary)',
                cursor: 'pointer', textAlign: 'left',
                transition: 'all var(--ds-motion-duration-base)',
                fontWeight: active === tab.id ? 600 : 500,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--ds-font-size-body)', marginBottom: 2 }}>
                <span>{tab.icon}</span><span>{tab.label}</span>
              </div>
              <div style={{ fontSize: 'var(--ds-font-size-caption)', opacity: active === tab.id ? 0.9 : 0.7 }}>{tab.desc}</div>
            </button>
          ))}
        </div>

        {active === 'steps' && (
          <Stack gap={4}>
            <Grid columns={{ base: '1fr', md: '1fr 1fr' }} gap="var(--ds-space-4)">
              {STEPS.map((step) => {
                const open = openStep === step.n;
                return (
                  <Card
                    key={step.n}
                    role="button"
                    tabIndex={0}
                    aria-expanded={open}
                    onClick={() => setOpenStep(open ? 0 : step.n)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setOpenStep(open ? 0 : step.n);
                      }
                    }}
                    style={{
                      padding: 'var(--ds-space-5)', textAlign: 'left', cursor: 'pointer',
                      background: open ? '#EFF8F8' : 'var(--ds-color-bg-surface)',
                      border: `1px solid ${open ? TEAL : 'var(--ds-color-border-subtle)'}`,
                    }}
                  >
                    <Flex gap="12px" align="flex-start">
                      <span style={{
                        display: 'grid', placeItems: 'center', width: '30px', height: '30px', flexShrink: 0,
                        borderRadius: '50%', background: open ? TEAL : '#F1F3F5',
                        color: open ? '#FFFFFF' : '#374151', fontWeight: 800, fontSize: '0.85rem',
                      }}>{step.n}</span>
                      <span style={{ flex: 1 }}>
                        <strong style={{ display: 'block', color: '#1A1D26', fontSize: '0.92rem' }}>{step.title}</strong>
                        <span style={{ display: 'block', color: '#6B7280', fontSize: '0.78rem', marginTop: 3, lineHeight: 1.5 }}>{step.short}</span>
                        {open && (
                          <span style={{ display: 'block', marginTop: '10px' }}>
                            <span style={{ display: 'block', color: '#374151', fontSize: '0.78rem', lineHeight: 1.6 }}>{step.details}</span>
                            <span style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '10px' }}>
                              {step.examples.map((ex) => (
                                <Badge key={ex} variant="subtle" style={{ fontSize: '0.66rem', background: '#F1F3F5', color: '#4B5563', padding: '3px 8px', borderRadius: '9999px' }}>{ex}</Badge>
                              ))}
                            </span>
                            <span style={{ display: 'block', marginTop: '10px', fontSize: '0.74rem', color: '#1A6B6E', fontWeight: 600 }}>
                              ⚑ {step.rule}
                            </span>
                          </span>
                        )}
                      </span>
                    </Flex>
                  </Card>
                );
              })}
            </Grid>

            <Callout type="info" title="Chatbot vs AI agent">
              A chatbot primarily generates responses. An AI agent decides which action or tool to use and executes tasks under controlled permissions. Steps 6–10 are what turn a chatbot into an agent.
            </Callout>
          </Stack>
        )}

        {active === 'architecture' && (
          <Stack gap={4}>
            <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
              <h3 style={{ margin: '0 0 4px 0' }}>Complete architecture</h3>
              <p style={{ margin: '0 0 14px 0', color: '#6B7280', fontSize: '0.8rem' }}>
                Request path with the three capability branches — retrieval, action, and memory — plus the safety gates every response passes.
              </p>
              <ArchDiagram arch={COMPLETE_ARCH} />
            </Card>

            <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
              <h3 style={{ margin: '0 0 4px 0' }}>Production architecture</h3>
              <p style={{ margin: '0 0 14px 0', color: '#6B7280', fontSize: '0.8rem' }}>
                The same agent behind a gateway, with rate limits and a dedicated agent service in front of inference, memory, retrieval, and tools.
              </p>
              <ArchDiagram arch={PROD_ARCH} />
            </Card>

            <PhaseFlow title="Step 5a · Index phase (build the knowledge base)" phases={INDEX_PHASES} color={TEAL} />
            <PhaseFlow title="Step 5b · Retrieve phase (answer with context)" phases={RETRIEVE_PHASES} color={PURPLE} />

            <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
              <h3 style={{ margin: '0 0 4px 0' }}>Step 8 · Guardrail flow</h3>
              <p style={{ margin: '0 0 12px 0', color: '#6B7280', fontSize: '0.8rem' }}>
                Checks run before execution. The LLM never touches the database directly — the backend executes the tool call and validates the result.
              </p>
              <Flex gap="8px" wrap>
                {GUARDRAIL_FLOW.map((g, i) => (
                  <React.Fragment key={g.step}>
                    <span style={{
                      padding: '9px 12px', borderRadius: '8px', background: '#FDF0EB',
                      border: `1px solid ${ORANGE}`, fontSize: '0.75rem', minWidth: '128px',
                    }}>
                      <strong style={{ display: 'block', color: '#1A1D26' }}>{g.step}</strong>
                      <span style={{ color: '#6B7280', fontSize: '0.68rem' }}>{g.desc}</span>
                    </span>
                    {i < GUARDRAIL_FLOW.length - 1 && <span style={{ color: '#9CA3AF', alignSelf: 'center' }}>→</span>}
                  </React.Fragment>
                ))}
              </Flex>
            </Card>
          </Stack>
        )}

        {active === 'studio' && (
          <Stack gap={4}>
            <CreationStudio types={CREATION_TYPES} />
            <Callout type="success" title="Outputs arrive clean">
              Every generation instruction forbids author, publisher, URL, citation, and copyright-credit details, and forbids protected characters, logos, and brand identities. Nothing to strip out after the fact.
            </Callout>
          </Stack>
        )}

        {active === 'formula' && (
          <Stack gap={4}>
            <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
              <h3 style={{ margin: '0 0 4px 0' }}>The formula</h3>
              <p style={{ margin: '0 0 14px 0', color: '#6B7280', fontSize: '0.8rem' }}>
                AI agent = every part below. Leave one out and you either have a chatbot, a liability, or a black box.
              </p>
              <Flex gap="8px" wrap align="center">
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1A1D26' }}>AI Agent =</span>
                {FORMULA_PARTS.map((p, i) => (
                  <React.Fragment key={p.part}>
                    <span style={{
                      padding: '8px 11px', borderRadius: '8px', background: '#EFF8F8',
                      border: `1px solid ${TEAL}`, fontSize: '0.76rem', textAlign: 'center',
                    }}>
                      <strong style={{ display: 'block', color: '#1A1D26' }}>{p.part}</strong>
                      <span style={{ color: '#6B7280', fontSize: '0.66rem' }}>{p.desc}</span>
                    </span>
                    {i < FORMULA_PARTS.length - 1 && <span style={{ color: '#9CA3AF' }}>+</span>}
                  </React.Fragment>
                ))}
              </Flex>
            </Card>

            <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
              <h3 style={{ margin: '0 0 12px 0' }}>Chatbot vs AI agent</h3>
              <Table columns={riskColumns} data={CHATBOT_VS_AGENT} sortable={false} />
            </Card>

            <Grid columns={{ base: '1fr', md: '1fr 1fr' }} gap="var(--ds-space-4)">
              <RiskRouter />
              <IndexCostSim />
            </Grid>

            <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
              <h3 style={{ margin: '0 0 4px 0' }}>Step 3 · System prompt template</h3>
              <p style={{ margin: '0 0 10px 0', color: '#6B7280', fontSize: '0.8rem' }}>
                The contract from step 3, filled in for a support agent. Copy it, change the bracketed parts, keep the escalation rule.
              </p>
              <CodeBlock language="text" code={`You are [role] for [product/team].

Goals:
- [primary job the agent owns]
- [second job, or "none"]

Rules:
1. Answer using tools and the knowledge base, never from guesswork.
2. If information is unavailable, say so — do not invent it.
3. Never perform [risky action] without explicit user confirmation.
4. Escalate to a human when [escalation condition].

Available tools: [tool_1], [tool_2], [tool_3]
Response format: [short / structured / JSON with these fields: ...]
Escalation policy: [when and how a human takes over]`} />
            </Card>
          </Stack>
        )}
      </Container>
    </div>
  );
}
