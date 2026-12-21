import React, { useState, useEffect } from 'react';
import * as Primitives from '../components/layout/Primitives.jsx';
import { Hero, CodeBlock, Table } from '../components/ui/Content.jsx';
import { Card, Badge, Callout } from '../components/ui/Core.jsx';
import { generateArtifact } from './enhancements/generation.js';

const { Container, Grid, Stack, Flex } = Primitives;

// Predefined categories for the reading plan
const CATEGORIES = [
  { id: 'rag', label: 'RAG', color: '#14B8A6', description: 'Retrieval-Augmented Generation' },
  { id: 'agents', label: 'Agents', color: '#F472B6', description: 'Autonomous agent workflows' },
  { id: 'prompts', label: 'Prompt Engineering', color: '#A78BFA', description: 'Prompt design & engineering' },
  { id: 'llm', label: 'LLM & Models', color: '#F87171', description: 'Model selection & evaluation' },
  { id: 'frameworks', label: 'Frameworks', color: '#22D3EE', description: 'LangChain, LlamaIndex, etc.' },
  { id: 'tools', label: 'Tools & Platforms', color: '#84CC16', description: 'Vector DBs, DBs, APIs' },
  { id: 'career', label: 'Career & Learning', color: '#FB923C', description: 'Skills, courses, certifications' },
];

const INITIAL_TOPICS = [
  { id: '1', title: 'RAG Fundamentals', description: 'Retrieval-Augmented Generation basics', category: 'rag', pinned: false },
  { id: '2', title: 'Prompt Engineering', description: 'Effective prompt design patterns', category: 'prompts', pinned: false },
  { id: '3', title: 'GraphRAG', description: 'Graph-enhanced RAG architectures', category: 'rag', pinned: false },
  { id: '4', title: 'Agentic AI', description: 'Autonomous agent workflows', category: 'agents', pinned: false },
  { id: '5', title: 'Model Evaluation', description: 'LLM evals and quality gates', category: 'llm', pinned: false },
];

// Group topics by category
const groupByCategory = (topics) => {
  const groups = {};
  CATEGORIES.forEach(c => groups[c.id] = []);
  topics.forEach(t => {
    if (groups[t.category]) {
      groups[t.category].push(t);
    } else {
      // Assign to a default category if not specified
      groups.other = groups.other || [];
      groups.other.push(t);
    }
  });
  return groups;
};

export default function MyReadingPlanTab() {
  const [topics, setTopics] = useState(() => {
    // Load from localStorage if available
    const stored = localStorage.getItem('my_reading_plan_topics');
    if (stored) return JSON.parse(stored);
    return INITIAL_TOPICS;
  });
  const [newTopic, setNewTopic] = useState('');
  const [newTopicCategory, setNewTopicCategory] = useState('rag');
  const [error, setError] = useState('');

  // Save to localStorage on every change
  useEffect(() => {
    localStorage.setItem('my_reading_plan_topics', JSON.stringify(topics));
  }, [topics]);

  const togglePin = (id) => {
    setTopics(topics.map(t => t.id === id ? { ...t, pinned: !t.pinned } : t));
  };

  const addTopic = () => {
    if (!newTopic.trim()) return;
    const exists = topics.some(t => t.title.toLowerCase() === newTopic.trim().toLowerCase());
    if (exists) {
      setError('This topic already exists.');
      return;
    }
    const newTopicObj = {
      id: String(Date.now()),
      title: newTopic.trim(),
      description: '',
      category: newTopicCategory,
      pinned: false,
    };
    setTopics([...topics, newTopicObj]);
    setNewTopic('');
    setNewTopicCategory('rag');
    setError('');
  };

  const deleteTopic = (id) => {
    setTopics(topics.filter(t => t.id !== id));
  };

  const groupedTopics = groupByCategory(topics);

  return (
    <div style={{ paddingBottom: '32px' }}>
      <Hero
        moduleId="foundations"
        moduleLabel="My Reading Plan"
        title='My Reading Plan - Save & Organize Topics'
        description='Add your interested topics here for easy reference. Pin important topics to keep them at the top. Organize by category.'
      />

      <Container size="wide">
        <Card style={{ padding: '20px', background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '12px' }}>
          <div style={{ marginBottom: '16px' }}>
            <div style={{ color: '#3A9B9F', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em' }}>MY READING PLAN</div>
            <h2 style={{ margin: '5px 0', color: '#1A1D26', fontSize: '1.2rem' }}>Your Interested Topics</h2>
            <p style={{ margin: 0, color: '#6B7280', fontSize: '0.82rem', lineHeight: 1.5 }}>
              Add topics you want to revisit. Pin important ones to keep them at the top. Organize using categories.
            </p>
          </div>

          {/* Add new topic form with category selector */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
              <select
                value={newTopicCategory}
                onChange={(e) => setNewTopicCategory(e.target.value)}
                style={{
                  padding: '6px 12px', border: '1px solid #D1D5DB',
                  borderRadius: '6px', fontSize: '0.78rem', color: '#1A1D26',
                  background: '#FFFFFF', minWidth: '140px',
                }}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id} style={{ color: cat.color, fontWeight: 500 }}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <input
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                placeholder="Add a new topic..."
                style={{
                  flex: '1', padding: '8px 12px', border: '1px solid #D1D5DB',
                  borderRadius: '6px', fontSize: '0.82rem', color: '#1A1D26',
                  background: '#FFFFFF', marginLeft: '8px',
                  transition: 'border-color 0.2s'
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addTopic();
                }}
                autoFocus={!topics.length}
              />
              <button
                onClick={addTopic}
                disabled={!newTopic.trim() || error}
                style={{
                  padding: '8px 16px', borderRadius: '6px', border: 'none',
                  background: newTopic.trim() && !error ? '#3A9B9F' : '#9CA3AF',
                  color: '#FFFFFF', cursor: newTopic.trim() && !error ? 'pointer' : 'not-allowed',
                  fontSize: '0.82rem', fontWeight: 600, transition: 'all 0.15s ease'
                }}
                aria-label="Add topic"
              >
                + Add
              </button>
              {error && (
                <span style={{ color: '#B42318', fontSize: '0.7rem', marginLeft: '8px' }}>
                  {error}
                </span>
              )}
            </div>
          </div>

          {/* Topics list grouped by category */}
          {CATEGORIES.map((cat) => {
            const catTopics = groupedTopics[cat.id] || [];
            if (catTopics.length === 0) return null;
            return (
              <div key={cat.id} style={{ marginBottom: '24px' }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  marginBottom: '8px', paddingBottom: '8px', borderBottom: '1px solid #F1F3F5'
                }}>
                  <span style={{ 
                    fontSize: '0.72rem', fontWeight: 600, color: cat.color,
                    display: 'flex', alignItems: 'center', gap: '4px'
                  }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: cat.color }} />
                    {cat.label}
                    {catTopics.length > 1 && <span style={{ fontSize: '0.62rem', color: '#6B7280', marginLeft: '4px' }}>({catTopics.length})</span>}
                  </span>
                  <span style={{ 
                    fontSize: '0.62rem', color: '#6B7280'
                  }}>Add: +</span>
                </div>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                  gap: '12px',
                }}>
                  {catTopics.map((topic) => (
                    <div
                      key={topic.id}
                      style={{
                        padding: '10px 14px',
                        borderRadius: '8px',
                        background: topic.pinned ? `${cat.color}20` : '#FAFBFC',
                        border: `1px solid ${topic.pinned ? cat.color : '#E5E7EB'}`,
                        transition: 'all 0.2s ease',
                        cursor: 'pointer',
                      }}
                      onClick={() => {/* handle click */}}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ 
                          fontWeight: topic.pinned ? 700 : 500, 
                          fontSize: '0.82rem', 
                          color: topic.pinned ? '#1A1D26' : '#374151',
                          whiteSpace: 'nowrap'
                        }}>
                          {topic.title}
                        </span>
                        <span style={{ 
                          fontSize: '0.65rem', 
                          color: topic.pinned ? cat.color : '#6B7280',
                          cursor: 'pointer'
                        }} onClick={(e) => {
                          e.stopPropagation();
                          togglePin(topic.id);
                        }}>
                          {topic.pinned ? '📌 Unpin' : '📌 Pin'}
                        </span>
                      </div>
                      {topic.description && (
                        <p style={{ margin: '4px 0 0', fontSize: '0.65rem', color: '#6B7280', lineHeight: 1.3 }}>
                          {topic.description}
                        </p>
                      )}
                      {topic.id !== catTopics[catTopics.length - 1]?.id && (
                        <button
                          style={{
                            position: 'absolute', right: '10px', top: '8px',
                            padding: '3px 6px', borderRadius: '4px', border: 'none',
                            background: '#EF4444', color: '#FFFFFF', fontSize: '0.58rem',
                            cursor: 'pointer', opacity: '0.8',
                            transition: 'opacity 0.15s'
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteTopic(topic.id);
                          }}
                          aria-label="Remove topic"
                          title="Remove topic"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* "Other" category - topics without a valid category */}
          {groupedTopics.other && groupedTopics.other.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                marginBottom: '8px', paddingBottom: '8px', borderBottom: '1px solid #F1F3F5'
              }}>
                <span style={{ 
                  fontSize: '0.72rem', fontWeight: 600, color: '#6B7286',
                  display: 'flex', alignItems: 'center', gap: '4px'
                }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50', background: '#6B7286' }} />
                  Other ({groupedTopics.other.length})
                </span>
                <span style={{ 
                  fontSize: '0.62rem', color: '#6B7280'
                }}>Add: +</span>
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '12px',
              }}>
                {groupedTopics.other.map((topic) => (
                  <div
                    key={topic.id}
                    style={{
                      padding: '10px 14px',
                      borderRadius: '8px',
                      background: topic.pinned ? '#F3F4F6' : '#FAFBFC',
                      border: `1px solid ${topic.pinned ? '#6B7286' : '#E5E7EB'}`,
                      transition: 'all 0.2s ease',
                      cursor: 'pointer',
                    }}
                    onClick={() => {/* handle click */}}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ 
                        fontWeight: topic.pinned ? 700 : 500, 
                        fontSize: '0.82rem', 
                        color: topic.pinned ? '#1A1D26' : '#374151',
                        whiteSpace: 'nowrap'
                      }}>
                        {topic.title}
                      </span>
                      <span style={{ 
                        fontSize: '0.65rem', 
                        color: topic.pinned ? '#6B7280' : '#9CA3AF',
                        cursor: 'pointer'
      }} onClick={(e) => {
                        e.stopPropagation();
                        togglePin(topic.id);
                      }}>
                        {topic.pinned ? '📌 Unpin' : '📌 Pin'}
                        </span>
                    </div>
                    {topic.description && (
                      <p style={{ margin: '4px 0 0', fontSize: '0.65rem', color: '#6B7280', lineHeight: 1.3 }}>
                        {topic.description}
                      </p>
                    )}
                    {topic.id !== groupedTopics.other[groupedTopics.other.length - 1]?.id && (
                      <button
                        style={{
                          position: 'absolute', right: '10px', top: '8px',
                          padding: '3px 6px', borderRadius: '4px', border: 'none',
                          background: '#EF4444', color: '#FFFFFF', fontSize: '0.58rem',
                          cursor: 'pointer', opacity: '0.8',
                          transition: 'opacity 0.15s'
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteTopic(topic.id);
                        }}
                        aria-label="Remove topic"
                        title="Remove topic"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add new category button */}
          {Object.keys(groupedTopics).length < CATEGORIES.length && (
            <div style={{ marginTop: '20px', padding: '12px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E5E7EB' }}>
              <button
                style={{
                  width: '100%', padding: '8px', borderRadius: '6px', border: 'none',
                  background: '#8B5CF6', color: '#FFFFFF', fontSize: '0.82rem',
                  fontWeight: 600, cursor: 'pointer', marginBottom: '8px'
                }}
                aria-label="Add new category"
                title="Add new topic category"
              >
                + Add new category
              </button>
              <p style={{ fontSize: '0.68rem', color: '#6B7280' }}>
                Currently {CATEGORIES.length - Object.keys(groupedTopics).length} categories available. Click to add a topic with a new category.
              </p>
            </div>
          )}
        </Card>
      </Container>
    </div>
  );
}