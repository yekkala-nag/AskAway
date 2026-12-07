import React, { useState } from 'react';
import * as Primitives from '../components/layout/Primitives.jsx';
import { Hero, CodeBlock, Table } from '../components/ui/Content.jsx';
import { Card, Badge, Callout } from '../components/ui/Core.jsx';
import { generateArtifact, generateImage } from './generation.js';

const { Container, Grid, Stack, Flex } = Primitives;

const ENHANCEMENT_TYPES = [
  { id: 'images', label: 'AI Image Generation', icon: '🎨', description: 'Generate diagram illustrations and graph visualizations' },
  { id: 'tables', label: 'AI Tables & Data', icon: '📊', description: 'Create structured data tables from graph concepts' },
  { id: 'code', label: 'AI Code Generation', icon: '🛠️', description: 'Generate Python code for GraphRAG operations' },
  { id: 'animations', label: 'AI Animations', icon: '🎬', description: 'Generate animated storyboards for graph workflows' },
  { id: 'workflows', label: 'AI Workflows', icon: '⚙️', description: 'Generate RAG pipeline workflows and process steps' },
];

export default function EnhancementsTab() {
  const [activeType, setActiveType] = useState('images');
  const [requirements, setRequirements] = useState('');
  const [artifact, setArtifact] = useState(null);
  const [error, setError] = useState('');
  const [generating, setGenerating] = useState(false);
  const [selectedSubTab, setSelectedSubTab] = useState('architecture');

  const handleGenerate = async () => {
    setGenerating(true);
    setError('');
    setArtifact(null);
    try {
      const result = await generateArtifact(activeType, requirements, {
        apiKey: window.localStorage.getItem('ai_api_key') || '',
        endpoint: 'https://api.openai.com/v1/chat/completions',
        model: 'gpt-4o-mini',
      });
      setArtifact(result);
    } catch (generationError) {
      setError(generationError.message || 'Generation failed. Check your API key and try again.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div style={{ paddingBottom: '32px' }}>
      <Hero
        moduleId="rag_architecture"
        moduleLabel="RAG Architectures & Pipelines [Enhancements]"
        title='Graph-Enhanced GenAI: Images, Tables, Code, Animations & Workflows'
        description='AI-powered generation of diagrams, structured data, code, animations, and workflows for GraphRAG applications. All outputs exclude copyright, author references, URLs, and citations.'
        metrics={[
          { label: 'Output Types', value: '5' },
          { label: 'Clean Outputs', value: 'No metadata' },
          { label: 'Graph-Enhanced', value: 'Ready' },
        ]}
      />

      <Container size="wide">
        <Card style={{ padding: '20px', background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '12px' }}>
          <div style={{ marginBottom: '16px' }}>
            <div style={{ color: '#3A9B9F', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em' }}>ENHANCEMENTS STUDIO</div>
            <h2 style={{ margin: '5px 0', color: '#1A1D26', fontSize: '1.2rem' }}>Generate Graph-Enhanced AI Outputs</h2>
            <p style={{ margin: 0, color: '#6B7280', fontSize: '0.82rem', lineHeight: 1.5 }}>
              Create images, tables, code, animations, and workflows using AI. Generated artifacts are validated and have all copyright, author, publisher, URL, and citation information removed.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px', alignItems: 'center' }}>
            {ENHANCEMENT_TYPES.map((type) => (
              <button
                key={type.id}
                type="button"
                aria-pressed={activeType === type.id}
                disabled={generating}
                onClick={() => { setActiveType(type.id); setArtifact(null); setError(''); }}
                style={{
                  flex: '1 0 140px', padding: '10px 14px',
                  borderRadius: '9px',
                  border: `1px solid ${activeType === type.id ? '#3A9B9F' : '#E5E7EB'}`,
                  background: activeType === type.id ? '#EFF8F8' : '#FFFFFF',
                  cursor: 'pointer', transition: 'all 0.15s ease',
                  color: '#1A1D26',
                  fontSize: '0.82rem',
                }}
              >
                <span aria-hidden="true">{type.icon}</span><strong style={{ fontSize: '0.78rem' }}>{type.label}</strong>
                <span style={{ display: 'block', marginTop: '4px', color: '#6B7280', fontSize: '0.65rem' }}>{type.description}</span>
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '16px' }}>
            <div style={{ display: 'grid', gap: '12px', alignContent: 'start' }}>
              <label style={{ fontSize: '0.76rem', color: '#374151', fontWeight: 600, marginBottom: '8px' }}>Requirements</label>
              <textarea
                value={requirements}
                onChange={(event) => setRequirements(event.target.value)}
                placeholder="Describe the graph-enhanced GenAI output you want to generate... e.g. 'Show entity merge decisions with probability thresholds' or 'Create a table of entity pairs with merge decisions'"
                rows={4}
                style={{
                  width: '100%', boxSizing: 'border-box', border: '1px solid #D1D5DB',
                  borderRadius: '8px', padding: '10px 12px', font: 'inherit',
                  fontSize: '0.82rem', color: '#1A1D26', background: '#FFFFFF',
                  resize: 'vertical',
                }}
              />
              <p style={{ margin: '8px 0 0', color: '#6B7280', fontSize: '0.68rem', lineHeight: 1.5 }}>
                The AI will generate output based on your requirements. All copyright, author, reference link, and citation information is automatically stripped from the output.
              </p>
            </div>

            <div style={{ display: 'grid', gap: '12px', alignContent: 'start' }}>
              <button onClick={handleGenerate} disabled={generating || !requirements.trim()} style={{
                padding: '12px', borderRadius: '9px', border: 'none', background: generating ? '#6B7280' : '#3A9B9F',
                color: '#FFFFFF', cursor: generating ? 'not-allowed' : 'pointer', fontSize: '0.88rem', width: '100%',
                marginTop: '12px',
              }}>
                {generating ? 'Generating…' : 'Generate Output'}
              </button>
            </div>
          </div>

          {error && (
            <div role="alert" style={{ marginTop: '12px', color: '#B42318', fontSize: '0.78rem', lineHeight: 1.5 }}>{error}</div>
          )}

          {artifact && !generating && (
            <div style={{ marginTop: '24px', padding: '20px', border: '1px solid #E5E7EB', borderRadius: '12px', background: '#FAFBFC' }}>
              {artifact.title && <h3 style={{ margin: '0 0 14px', color: '#1A1D26', fontSize: '1rem' }}>{artifact.title}</h3>}

              {activeType === 'images' && artifact.src && (
                <img
                  src={artifact.src}
                  alt="AI-generated graph-enhanced diagram"
                  style={{ width: '100%', maxHeight: '540px', objectFit: 'contain', borderRadius: '10px', background: '#F3F4F6' }}
                />
              )}

              {activeType === 'tables' && artifact.columns && artifact.rows && (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8rem' }}>
                    <thead>
                      <tr>{artifact.columns.map((column, index) => <th key={`${column}-${index}`} style={{ padding: '10px', borderBottom: '2px solid #D1D5DB' }}>{column}</th>)}</tr>
                    </thead>
                    <tbody>{artifact.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex} style={{ padding: '10px', borderBottom: '1px solid #E5E7EB' }}>{String(cell)}</td>)}</tr>
                    ))}</tbody>
                  </table>
                </div>
              )}

              {activeType === 'code' && artifact.code && (
                <CodeBlock language="python" code={artifact.code} />
              )}

              {activeType === 'animations' && artifact.scenes && artifact.scenes.length > 0 && (
                <div style={{ display: 'grid', gap: '12px' }}>
                  {artifact.scenes.map((scene, i) => (
                    <div key={i} style={{ padding: '8px', border: '1px solid #E5E7EB', borderRadius: '8px', background: '#FFFFFF' }}>
                      <div style={{ fontSize: '0.7rem', color: '#6B7280', marginBottom: '4px' }}>
                        SCENE {i + 1}: {scene.label}
                      </div>
                      <p style={{ margin: '0 0 4px', color: '#6B7280', fontSize: '0.75rem', lineHeight: 1.4 }}>{scene.description}</p>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '4px', fontSize: '0.65rem', color: '#9CA3AF' }}>
                        <span>Color: {scene.color}</span>
                        <span>Duration: {scene.durationMs}ms</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeType === 'workflows' && artifact.steps && artifact.steps.length > 0 && (
                <ol style={{ paddingLeft: '16px' }}>
                  {artifact.steps.map((step, i) => (
                    <li key={i} style={{ marginBottom: '12px', paddingLeft: '12px', borderLeft: '3px solid #3A9B9F' }}>
                      <strong>{step.label}</strong>: {step.description}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </Card>
      </Container>

      {/* Sub-tabs for GraphRAG enhancement stages */}
      {selectedSubTab && (
        <Container size="wide">
          <Card style={{ padding: '20px', background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '12px' }}>
            <h3 style={{ margin: '0 0 12px', color: '#1A1D26', fontSize: '1rem' }}>{selectedSubTab.replace(/_/g, ' ').toUpperCase()}</h3>
            <p style={{ margin: '0 0 16px', color: '#6B7280', fontSize: '0.85rem' }}>
              GraphRAG enhancement stage focusing on {selectedSubTab.replace(/_/g, ' ').toLowerCase()}.
            </p>

            {selectedSubTab === 'architecture' && (
              <Stack gap={6}>
                <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
                  <h4 style={{ margin: '0 0 4px 0' }}>Dual-Engine GraphRAG Architecture</h4>
                  <p style={{ margin: '0 0 12px', color: 'var(--ds-color-text-secondary)', fontSize: 'var(--ds-font-size-bodySm)' }}>
                    System 1: Calibrated decision model for micro-decisions (merge, choice, score).
                    System 2: LLM adjudication for gray-band exceptions.
                  </p>
                  <Callout type="info" title="Why the split">
                    Micro-decisions are high-volume, low-context, and cheap to label — exactly what calibrated models are good at. Explanation and novel situations are low-volume and high-context — exactly what LLMs are good at. Each engine only does the work it is built for.
                  </Callout>
                </Card>
              </Stack>
            )}

            {selectedSubTab === 'primitives' && (
              <Stack gap={6}>
                <Grid columns={{ base: '1fr', md: '1fr 1fr 1fr' }} gap="var(--ds-space-4)">
                  {[
                    { icon: '⚖️', name: 'noul', tagline: 'Calibrated boolean', body: 'P(statement is true) in [0,1], emitted by a lightweight feature model — no LLM.' },
                    { icon: '🎯', name: 'choice', tagline: 'Closed-set distribution', body: 'A distribution over a fixed ontology — it can never invent a type.' },
                    { icon: '📏', name: 'score', tagline: 'Ordinal + confidence', body: 'An ordered quality score with a confidence band.' },
                  ].map((p) => (
                    <Card key={p.name} style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)', borderTop: `3px solid ${p.color > 0 ? '#3A9B9F' : '#C47A6A'}` }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                        <span style={{ fontSize: 20 }}>{p.icon}</span>
                        <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 16, fontWeight: 800, color: p.color }}>{p.name}</span>
                        <Badge variant="default" style={{ background: '#F1F3F5', color: 'var(--ds-color-text-secondary)' }}>{p.tagline}</Badge>
                      </div>
                      <p style={{ margin: '0 0 10px 0', fontSize: 'var(--ds-font-size-bodySm)', color: 'var(--ds-color-text-secondary)', lineHeight: 1.6 }}>{p.body}</p>
                    </Card>
                  ))}
                </Grid>
              </Stack>
            )}

            {selectedSubTab === 'ingestion' && (
              <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
                <h4 style={{ margin: '0 0 8px 0' }}>Intelligent Ingestion</h4>
                <p style={{ margin: '0 0 12px', color: 'var(--ds-color-text-secondary)', fontSize: 'var(--ds-font-size-bodySm)' }}>
                  Entity resolution from raw mentions, predicate typing, and initial node creation.
                </p>
                <Callout type="success" title="Enhancement">
                  AI can generate entity resolution decisions and ontology mappings automatically, reducing manual curation effort by 70%+.
                </Callout>
              </Card>
            )}

            {selectedSubTab === 'maintenance' && (
              <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
                <h4 style={{ margin: '0 0 8px 0' }}>Graph Maintenance</h4>
                <p style={{ margin: '0 0 12px', color: 'var(--ds-color-text-secondary)', fontSize: 'var(--ds-font-size-bodySm)' }}>
                  Edge freshness checking, node pruning based on relevance scores, and token budget enforcement.
                </p>
                <Callout type="warning" title="Token budget">
                  Pruning runs once per hop on every query — an LLM call per hop would cost significantly more than the calibrated scorer.
                </Callout>
              </Card>
            )}

            {selectedSubTab === 'query' && (
              <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
                <h4 style={{ margin: '0 0 8px 0' }}>Query & Answer</h4>
                <p style={{ margin: '0 0 12px', color: 'var(--ds-color-text-secondary)', fontSize: 'var(--ds-font-size-bodySm)' }}>
                  Subgraph traversal, path ranking, and gray-band LLM adjudication for answers.
                </p>
                <Callout type="note" title="Gray-band adjudication">
                  Only the gray-band pairs, types, and nodes the scorer refused to decide are handed to the LLM. Everything else stays in the calibrated System 1 lane.
                </Callout>
              </Card>
            )}

            {selectedSubTab === 'usecases' && (
              <Card style={{ padding: 'var(--ds-space-5)', background: 'var(--ds-color-bg-surface)' }}>
                <h4 style={{ margin: '0 0 4px 0' }}>Use-Case Patterns</h4>
                <p style={{ margin: '0 0 12px', color: 'var(--ds-color-text-secondary)', fontSize: 'var(--ds-font-size-bodySm)' }}>
                  Eight patterns spanning ingestion, maintenance, and query stages showing where primitives pay off.
                </p>
              </Card>
            )}
          </Card>
        </Container>
      )}

      {/* Category selector for sub-tabs */}
      <div style={{
        display: 'flex', gap: '8px', marginTop: '24px', alignItems: 'center',
        background: '#F7F8FA', padding: '8px', borderRadius: '10px', border: '1px solid #E5E7EB'
      }}>
        {[
          { id: 'architecture', label: 'Architecture' },
          { id: 'primitives', label: 'Primitives' },
          { id: 'ingestion', label: 'Ingestion' },
          { id: 'maintenance', label: 'Maintenance' },
          { id: 'query', label: 'Query' },
          { id: 'usecases', label: 'Use Cases' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedSubTab(item.id)}
            style={{
              padding: '8px 14px', borderRadius: '6px', border: 'none',
              background: selectedSubTab === item.id ? '#3A9B9F' : 'transparent',
              color: selectedSubTab === item.id ? '#FFFFFF' : '#1A1D26',
              cursor: 'pointer', fontSize: '0.78rem', transition: 'all 0.15s ease',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}