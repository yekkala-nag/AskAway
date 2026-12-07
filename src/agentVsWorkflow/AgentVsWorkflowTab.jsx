import React, { useState } from 'react';
import * as Primitives from '../components/layout/Primitives.jsx';
import { Hero } from '../components/ui/Content.jsx';
import { Card, Badge, Callout } from '../components/ui/Core.jsx';
import CreationStudio from '../aiGenTools/CreationStudio.jsx';
import { CREATION_TYPES } from '../aiGenTools/creationTypes.js';
import {
  HEADLINE,
  CONCEPT,
  ROWS,
  AGENT_ARCH,
  WORKFLOW_ARCH,
  AGENT_LOOP,
  WORKFLOW_CHAIN,
  RUNTIMES,
  DECISION_TEST,
  WHEN,
  MISTAKE,
} from './agentVsWorkflowContent.js';

const { Container, Grid, Stack, Flex } = Primitives;

const PURPLE = '#9B89C4';
const ORANGE = '#C47A6A';

const SUBTABS = [
  { id: 'compare', icon: '⚖️', label: '1. Side by Side', desc: 'Concept + architecture' },
  { id: 'runtime', icon: '⚙️', label: '2. Execution & Runtime', desc: 'Loops, chains, frameworks' },
  { id: 'studio', icon: '🎨', label: '3. AI Studio', desc: 'Generate the 6 artifacts' },
];

const ARROW = { stroke: '#9CA3AF', strokeWidth: 1.5 };

function RowHeader({ row }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
      <span style={{
        display: 'grid', placeItems: 'center', width: '26px', height: '26px', borderRadius: '50%',
        background: '#1A1D26', color: '#FFFFFF', fontWeight: 800, fontSize: '0.75rem',
      }}>{row.n}</span>
      <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#1A1D26', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
        {row.icon} {row.label}
      </span>
      <span style={{ flex: 1, height: '1px', background: 'var(--ds-color-border-subtle)' }} />
    </div>
  );
}

function SideCard({ side, color, children }) {
  return (
    <Card style={{
      padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)',
      borderTop: `3px solid ${color}`,
    }}>
      <Badge variant="subtle" style={{
        fontSize: '0.68rem', fontWeight: 700, padding: '4px 10px', borderRadius: '9999px',
        background: `${color}22`, color: color === PURPLE ? '#5B4B8A' : '#8A4636',
        marginBottom: '10px',
      }}>{side}</Badge>
      {children}
    </Card>
  );
}

function DiagramCard({ title, caption, children }) {
  return (
    <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
      <h4 style={{ margin: '0 0 4px 0', fontSize: '0.9rem', color: '#1A1D26' }}>{title}</h4>
      <p style={{ margin: '0 0 12px 0', fontSize: '0.74rem', color: '#6B7280' }}>{caption}</p>
      {children}
    </Card>
  );
}

function AgentArch() {
  return (
    <svg viewBox="0 0 440 250" width="100%" role="img"
      aria-label="Agent architecture: a user goal feeds the agent, which stays linked to memory and to tools"
      style={{ display: 'block', background: '#FAFBFC', border: '1px solid #E5E7EB', borderRadius: '10px' }}>
      <defs>
        <marker id="aw-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#9CA3AF" />
        </marker>
      </defs>
      <rect x="150" y="12" width="140" height="46" rx="8" fill="#F1EDF9" stroke="#9B89C4" strokeWidth="1.4" />
      <text x="220" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1A1D26">Memory</text>
      <text x="220" y="47" textAnchor="middle" fontSize="8.5" fill="#4B5563">short-term / long-term</text>

      <rect x="12" y="122" width="96" height="44" rx="8" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.4" />
      <text x="60" y="149" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1A1D26">User goal</text>

      <rect x="140" y="112" width="160" height="64" rx="10" fill="#F1EDF9" stroke="#9B89C4" strokeWidth="2" />
      <text x="220" y="140" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1A1D26">AI Agent</text>
      <text x="220" y="157" textAnchor="middle" fontSize="9.5" fill="#4B5563">Planner + Reasoner</text>

      <rect x="332" y="52" width="96" height="160" rx="8" fill="#FFFFFF" stroke="#9B89C4" strokeWidth="1.4" />
      <text x="380" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1A1D26">Tools</text>
      <line x1="342" y1="84" x2="418" y2="84" stroke="#E5E7EB" strokeWidth="1" />
      <text x="380" y="106" textAnchor="middle" fontSize="9.5" fill="#1A1D26">APIs</text>
      <text x="380" y="130" textAnchor="middle" fontSize="9.5" fill="#1A1D26">Databases</text>
      <text x="380" y="154" textAnchor="middle" fontSize="9.5" fill="#1A1D26">Code / CLI</text>
      <text x="380" y="178" textAnchor="middle" fontSize="9.5" fill="#1A1D26">Web search</text>

      <line x1="108" y1="144" x2="138" y2="144" {...ARROW} markerEnd="url(#aw-a)" />
      <line x1="220" y1="58" x2="220" y2="110" {...ARROW} markerEnd="url(#aw-a)" markerStart="url(#aw-a)" />
      <line x1="300" y1="144" x2="330" y2="144" {...ARROW} markerEnd="url(#aw-a)" markerStart="url(#aw-a)" />
    </svg>
  );
}

function WorkflowArch() {
  return (
    <svg viewBox="0 0 440 250" width="100%" role="img"
      aria-label="Workflow architecture: an orchestrator fans out to fixed steps from input to output"
      style={{ display: 'block', background: '#FAFBFC', border: '1px solid #E5E7EB', borderRadius: '10px' }}>
      <defs>
        <marker id="aw-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#9CA3AF" />
        </marker>
      </defs>
      <rect x="56" y="12" width="328" height="48" rx="8" fill="#FDF0EB" stroke="#C47A6A" strokeWidth="1.4" />
      <text x="220" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1A1D26">Workflow orchestrator</text>
      <text x="220" y="47" textAnchor="middle" fontSize="8.5" fill="#4B5563">e.g. LangChain, Airflow, Step Functions</text>

      {WORKFLOW_ARCH.chain.map((s, i) => {
        const x = 11 + i * 72;
        const cx = x + 29;
        return (
          <g key={`${s.label}-${i}`}>
            <line x1={cx} y1="60" x2={cx} y2="130" stroke="#C47A6A" strokeWidth="1.2" strokeDasharray="4 3" />
            <rect x={x} y="132" width="58" height="58" rx="7" fill="#FFFFFF" stroke="#C47A6A" strokeWidth="1.4" />
            {s.sub ? (
              <>
                <text x={cx} y="157" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1D26">{s.label}</text>
                <text x={cx} y="172" textAnchor="middle" fontSize="7.5" fill="#4B5563">{s.sub}</text>
              </>
            ) : (
              <text x={cx} y="165" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1D26">{s.label}</text>
            )}
            {i > 0 && (
              <line x1={x - 12} y1="161" x2={x - 2} y2="161" {...ARROW} markerEnd="url(#aw-w)" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function AgentLoop() {
  const boxes = [
    { b: AGENT_LOOP[0], x: 20, y: 20, cx: 105 },
    { b: AGENT_LOOP[1], x: 250, y: 20, cx: 335 },
    { b: AGENT_LOOP[2], x: 250, y: 164, cx: 335 },
    { b: AGENT_LOOP[3], x: 20, y: 164, cx: 105 },
  ];
  return (
    <svg viewBox="0 0 440 240" width="100%" role="img"
      aria-label="Agent execution loop: perceive, plan, act, observe, then back to perceive"
      style={{ display: 'block', background: '#FAFBFC', border: '1px solid #E5E7EB', borderRadius: '10px' }}>
      <defs>
        <marker id="aw-l" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#9CA3AF" />
        </marker>
      </defs>
      {boxes.map(({ b, x, y, cx }) => (
        <g key={b.label}>
          <rect x={x} y={y} width="170" height="56" rx="9" fill="#F1EDF9" stroke="#9B89C4" strokeWidth="1.4" />
          <text x={cx} y={y + 24} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A1D26">
            {b.n}. {b.label}
          </text>
          <text x={cx} y={y + 40} textAnchor="middle" fontSize="9" fill="#4B5563">{b.desc}</text>
        </g>
      ))}
      <line x1="190" y1="48" x2="248" y2="48" {...ARROW} markerEnd="url(#aw-l)" />
      <line x1="335" y1="76" x2="335" y2="162" {...ARROW} markerEnd="url(#aw-l)" />
      <line x1="250" y1="192" x2="192" y2="192" {...ARROW} markerEnd="url(#aw-l)" />
      <line x1="105" y1="164" x2="105" y2="78" {...ARROW} markerEnd="url(#aw-l)" />
      <circle cx="220" cy="120" r="26" fill="#FFFFFF" stroke="#9B89C4" strokeWidth="1.6" />
      <text x="220" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1A1D26">Agent</text>
    </svg>
  );
}

function WorkflowChain() {
  return (
    <svg viewBox="0 0 440 130" width="100%" role="img"
      aria-label="Workflow execution chain: trigger, execute steps in order, final output"
      style={{ display: 'block', background: '#FAFBFC', border: '1px solid #E5E7EB', borderRadius: '10px' }}>
      <defs>
        <marker id="aw-c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#9CA3AF" />
        </marker>
      </defs>
      {WORKFLOW_CHAIN.map((s, i) => {
        const x = 2 + i * 90;
        const cx = x + 38;
        return (
          <g key={`${s.label}-${i}`}>
            <rect x={x} y="34" width="76" height="62" rx="7" fill="#FDF0EB" stroke="#C47A6A" strokeWidth="1.4" />
            {s.sub ? (
              <>
                <text x={cx} y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1D26">{s.label}</text>
                <text x={cx} y="76" textAnchor="middle" fontSize="8.5" fill="#4B5563">{s.sub}</text>
              </>
            ) : (
              <text x={cx} y="70" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1A1D26">{s.label}</text>
            )}
            {i > 0 && (
              <line x1={x - 12} y1="65" x2={x - 2} y2="65" {...ARROW} markerEnd="url(#aw-c)" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function RuntimeCard({ data, color, textColor }) {
  return (
    <Card style={{
      padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)',
      borderTop: `3px solid ${color}`,
    }}>
      <h4 style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: '#1A1D26' }}>{data.label}</h4>
      <Flex gap="8px" wrap>
        {data.items.map((item) => (
          <span key={item} style={{
            padding: '7px 11px', borderRadius: '8px', background: `${color}18`,
            border: `1px solid ${color}`, fontSize: '0.75rem', fontWeight: 600, color: textColor,
          }}>{item}</span>
        ))}
      </Flex>
      <div style={{ height: '1px', background: 'var(--ds-color-border-subtle)', margin: '14px 0 10px' }} />
      <Flex gap="6px" wrap>
        {data.traits.map((trait) => (
          <Badge key={trait} variant="subtle" style={{
            fontSize: '0.66rem', background: '#F1F3F5', color: '#4B5563',
            padding: '3px 8px', borderRadius: '9999px',
          }}>{trait}</Badge>
        ))}
      </Flex>
    </Card>
  );
}

export default function AgentVsWorkflowTab() {
  const [active, setActive] = useState('compare');

  return (
    <div style={{ paddingBottom: 'var(--ds-space-12)' }}>
      <Hero
        moduleId="agents_frameworks"
        moduleLabel="Agent Systems & Frameworks [Agent vs Workflow]"
        title="AI Agent vs AI Workflow"
        description="Agents perceive, plan, act, and observe on their own. Workflows run a fixed sequence you wrote in advance. Compare them across concept, architecture, execution flow, and runtime — then generate images, tables, graphs, code, animations, and workflows with AI."
        metrics={[
          { label: 'Comparison rows', value: '4' },
          { label: 'Execution models', value: '2' },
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
                background: active === tab.id ? PURPLE : 'transparent',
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

        {active === 'compare' && (
          <Stack gap={4}>
            <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
              <Grid columns={{ base: '1fr', md: '1fr 1fr' }} gap="var(--ds-space-4)">
                <div style={{ padding: '14px', borderRadius: '10px', background: '#F1EDF9', border: `1px solid ${PURPLE}` }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.06em', color: '#5B4B8A', marginBottom: '6px' }}>AI AGENT</div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#1A1D26', lineHeight: 1.5 }}>{HEADLINE.agent}</div>
                </div>
                <div style={{ padding: '14px', borderRadius: '10px', background: '#FDF0EB', border: `1px solid ${ORANGE}` }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.06em', color: '#8A4636', marginBottom: '6px' }}>AI WORKFLOW</div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#1A1D26', lineHeight: 1.5 }}>{HEADLINE.workflow}</div>
                </div>
              </Grid>
            </Card>

            <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
              <h3 style={{ margin: '0 0 6px 0', fontSize: '0.95rem' }}>🧪 The decision test</h3>
              <p style={{ margin: '0 0 14px', fontSize: '0.86rem', fontWeight: 600, color: '#1A1D26', lineHeight: 1.6 }}>{DECISION_TEST}</p>
              <Grid columns={{ base: '1fr', md: '1fr 1fr' }} gap="var(--ds-space-4)">
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#8A4636', marginBottom: '8px' }}>CHOOSE A WORKFLOW WHEN</div>
                  <Flex gap="6px" wrap>
                    {WHEN.workflow.map((w) => (
                      <Badge key={w} variant="subtle" style={{ fontSize: '0.68rem', background: '#FDF0EB', color: '#8A4636', padding: '4px 9px', borderRadius: '9999px' }}>{w}</Badge>
                    ))}
                  </Flex>
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#5B4B8A', marginBottom: '8px' }}>CHOOSE AN AGENT WHEN</div>
                  <Flex gap="6px" wrap>
                    {WHEN.agent.map((w) => (
                      <Badge key={w} variant="subtle" style={{ fontSize: '0.68rem', background: '#F1EDF9', color: '#5B4B8A', padding: '4px 9px', borderRadius: '9999px' }}>{w}</Badge>
                    ))}
                  </Flex>
                </div>
              </Grid>
              <p style={{ margin: '14px 0 0', fontSize: '0.76rem', color: '#6B7280' }}>⚑ Most common mistake: {MISTAKE}</p>
            </Card>

            <RowHeader row={ROWS[0]} />
            <Grid columns={{ base: '1fr', md: '1fr 1fr' }} gap="var(--ds-space-4)">
              <SideCard side="AI Agent" color={PURPLE}>
                <p style={{ margin: 0, fontSize: '0.86rem', color: '#374151', lineHeight: 1.65 }}>{CONCEPT.agent}</p>
              </SideCard>
              <SideCard side="AI Workflow" color={ORANGE}>
                <p style={{ margin: 0, fontSize: '0.86rem', color: '#374151', lineHeight: 1.65 }}>{CONCEPT.workflow}</p>
              </SideCard>
            </Grid>

            <RowHeader row={ROWS[1]} />
            <Grid columns={{ base: '1fr', md: '1fr 1fr' }} gap="var(--ds-space-4)">
              <DiagramCard title="Agent architecture" caption="The planner sits in the loop with memory and tools — it chooses what to call.">
                <AgentArch />
              </DiagramCard>
              <DiagramCard title="Workflow architecture" caption="The orchestrator owns the order; each step runs the same way every time.">
                <WorkflowArch />
              </DiagramCard>
            </Grid>
          </Stack>
        )}

        {active === 'runtime' && (
          <Stack gap={4}>
            <RowHeader row={ROWS[2]} />
            <Grid columns={{ base: '1fr', md: '1fr 1fr' }} gap="var(--ds-space-4)">
              <DiagramCard title="Agent execution flow" caption="A closed loop: every observation feeds the next decision.">
                <AgentLoop />
              </DiagramCard>
              <DiagramCard title="Workflow execution flow" caption="An open chain: trigger, run the steps in order, emit the output.">
                <WorkflowChain />
              </DiagramCard>
            </Grid>

            <RowHeader row={ROWS[3]} />
            <Grid columns={{ base: '1fr', md: '1fr 1fr' }} gap="var(--ds-space-4)">
              <RuntimeCard data={RUNTIMES.agent} color={PURPLE} textColor="#5B4B8A" />
              <RuntimeCard data={RUNTIMES.workflow} color={ORANGE} textColor="#8A4636" />
            </Grid>

            <Callout type="info" title="Same framework, different contract">
              LangChain appears on both sides because it ships chains and agent runners. The difference is not the library — it is whether the model picks the next step or you already did.
            </Callout>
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
      </Container>
    </div>
  );
}
