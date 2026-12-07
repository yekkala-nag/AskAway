import React, { useState } from 'react';
import * as Primitives from '../components/layout/Primitives.jsx';
import { Hero, Table } from '../components/ui/Content.jsx';
import { Card, Badge, Callout } from '../components/ui/Core.jsx';
import CreationStudio from '../aiGenTools/CreationStudio.jsx';
import { CREATION_TYPES } from '../aiGenTools/creationTypes.js';
import { STEPS8, platformsByCategory } from './agentBuild8Content.js';

const { Container, Grid, Stack, Flex } = Primitives;

const GREEN = '#3F7A56';

const SUBTABS = [
  { id: 'steps', icon: '🧱', label: '1. The 8 Steps', desc: 'Purpose → testing & evals' },
  { id: 'platforms', icon: '🗂️', label: '2. Platform Landscape', desc: '12 products, 4 categories' },
  { id: 'studio', icon: '🎨', label: '3. AI Studio', desc: 'Generate the 6 artifacts' },
];

const PLATFORM_COLUMNS = [
  {
    key: 'product',
    header: 'Product / Platform',
    render: (v, row) => (
      <span>
        <strong>{v}</strong>
        {row.vendor ? <span style={{ color: '#6B7280', fontWeight: 400 }}> ({row.vendor})</span> : null}
      </span>
    ),
  },
  { key: 'llm', header: 'LLM' },
  { key: 'deployment', header: 'Deployment' },
  { key: 'features', header: 'Key Features' },
  { key: 'bestFor', header: 'Best For' },
];

export default function AgentBuild8Tab() {
  const [active, setActive] = useState('steps');
  const [openStep, setOpenStep] = useState(1);
  const groups = platformsByCategory();

  return (
    <div style={{ paddingBottom: 'var(--ds-space-12)' }}>
      <Hero
        moduleId="agents_frameworks"
        moduleLabel="Agent Systems & Frameworks [8 Steps]"
        title="How to Build an AI Agent — 8 Steps"
        description="Define purpose & scope, design the system prompt, choose the LLM, add tools, memory, orchestration, a user interface, and testing & evals — then survey the platform landscape and generate images, tables, graphs, code, animations, and workflows for it with AI."
        metrics={[
          { label: 'Steps from purpose to evals', value: '8' },
          { label: 'Platforms compared', value: '12' },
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
                background: active === tab.id ? GREEN : 'transparent',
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
            <Card style={{ padding: 'var(--ds-space-4)', background: 'var(--ds-color-bg-surface)' }}>
              <h4 style={{ margin: '0 0 10px 0', fontSize: '0.85rem', color: '#1A1D26' }}>The build order</h4>
              <Flex gap="6px" wrap align="center">
                {STEPS8.map((step, i) => (
                  <React.Fragment key={step.n}>
                    <span style={{
                      padding: '6px 10px', borderRadius: '9999px',
                      background: openStep === step.n ? GREEN : '#F1F3F5',
                      color: openStep === step.n ? '#FFFFFF' : '#374151',
                      fontSize: '0.72rem', fontWeight: 600, whiteSpace: 'nowrap',
                    }}>{step.n}. {step.title}</span>
                    {i < STEPS8.length - 1 && <span style={{ color: '#9CA3AF' }}>→</span>}
                  </React.Fragment>
                ))}
              </Flex>
            </Card>

            <Grid columns={{ base: '1fr', md: '1fr 1fr' }} gap="var(--ds-space-4)">
              {STEPS8.map((step) => {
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
                      background: open ? '#F0F6F2' : 'var(--ds-color-bg-surface)',
                      border: `1px solid ${open ? GREEN : 'var(--ds-color-border-subtle)'}`,
                    }}
                  >
                    <Flex gap="12px" align="flex-start">
                      <span style={{
                        display: 'grid', placeItems: 'center', width: '30px', height: '30px', flexShrink: 0,
                        borderRadius: '50%', background: open ? GREEN : '#F1F3F5',
                        color: open ? '#FFFFFF' : '#374151', fontWeight: 800, fontSize: '0.85rem',
                      }}>{step.n}</span>
                      <span style={{ flex: 1 }}>
                        <strong style={{ display: 'block', color: '#1A1D26', fontSize: '0.92rem' }}>{step.title}</strong>
                        <span style={{ display: 'block', color: '#6B7280', fontSize: '0.78rem', marginTop: 3, lineHeight: 1.5 }}>{step.short}</span>
                        {open && (
                          <span style={{ display: 'block', marginTop: '10px' }}>
                            <span style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                              {step.items.map((item) => (
                                <Badge key={item} variant="subtle" style={{ fontSize: '0.66rem', background: '#F1F3F5', color: '#4B5563', padding: '3px 8px', borderRadius: '9999px' }}>{item}</Badge>
                              ))}
                            </span>
                            <span style={{ display: 'block', marginTop: '10px', fontSize: '0.74rem', color: '#2F5D40', fontWeight: 600 }}>
                              ⚑ {step.note}
                            </span>
                          </span>
                        )}
                      </span>
                    </Flex>
                  </Card>
                );
              })}
            </Grid>

            <Callout type="info" title="Steps 1–3 decide; steps 4–7 build; step 8 proves it">
              The first three steps are cheap to change and expensive to get wrong. The last one is the only step that tells you the other seven worked.
            </Callout>
          </Stack>
        )}

        {active === 'platforms' && (
          <Stack gap={4}>
            {groups.map((group) => (
              <Card key={group.id} style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
                <Flex gap="10px" align="center" style={{ marginBottom: '12px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: group.color }} aria-hidden="true" />
                  <h3 style={{ margin: 0, fontSize: '0.95rem' }}>{group.label}</h3>
                  <Badge variant="subtle" style={{ fontSize: '0.66rem', background: '#F1F3F5', color: '#4B5563', padding: '3px 8px', borderRadius: '9999px' }}>
                    {group.rows.length} products
                  </Badge>
                </Flex>
                <Table columns={PLATFORM_COLUMNS} data={group.rows} sortable={false} />
              </Card>
            ))}

            <Callout type="warning" title="Pick for the job, not the logo">
              Consumer assistants optimise for breadth, coding tools for repos, no-code builders for wiring, frameworks for control. The right column of each table is the only one that decides.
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
