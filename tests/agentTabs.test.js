import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  STEPS8,
  PLATFORMS,
  PLATFORM_CATEGORIES,
  platformsByCategory,
} from '../src/agentBuild8/agentBuild8Content.js';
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
} from '../src/agentVsWorkflow/agentVsWorkflowContent.js';

function assertClean(text, label) {
  assert.ok(!/https?:\/\/|www\./i.test(text), `${label}: no URLs`);
  assert.ok(!/©|®|™|copyright/i.test(text), `${label}: no copyright marks`);
  assert.ok(!/\bwritten by\b|\bauthor\b|\bpublisher\b|\bcitation\b/i.test(text), `${label}: no author/publisher credits`);
  assert.ok(!/genai\.works|nov 2026 edition/i.test(text), `${label}: source watermark stripped`);
}

describe('agentBuild8 content', () => {
  it('has the eight steps in order, each with sub-items and a note', () => {
    assert.equal(STEPS8.length, 8);
    assert.deepEqual(STEPS8.map((s) => s.n), [1, 2, 3, 4, 5, 6, 7, 8]);
    for (const step of STEPS8) {
      assert.ok(step.title.length > 0, `step ${step.n} has a title`);
      assert.ok(step.items.length >= 4, `step ${step.n} has at least 4 sub-items`);
      assert.ok(step.note.length > 0, `step ${step.n} has a note`);
    }
  });

  it('covers the full platform landscape: 12 products across 4 categories', () => {
    assert.equal(PLATFORMS.length, 12);
    assert.equal(PLATFORM_CATEGORIES.length, 4);
    const ids = new Set(PLATFORM_CATEGORIES.map((c) => c.id));
    for (const p of PLATFORMS) {
      assert.ok(ids.has(p.category), `${p.product} maps to a known category`);
      assert.ok(p.product && p.llm && p.deployment && p.features && p.bestFor, `${p.product} has every column`);
    }
    const groups = platformsByCategory();
    assert.deepEqual(groups.map((g) => g.id), ['consumer', 'coding', 'nocode', 'frameworks']);
    for (const g of groups) assert.equal(g.rows.length, 3, `${g.id} has 3 products`);
    assert.equal(groups.reduce((n, g) => n + g.rows.length, 0), PLATFORMS.length, 'no product lost in grouping');
  });

  it('carries no URLs, copyright, author, or source watermark', () => {
    assertClean(JSON.stringify({ STEPS8, PLATFORMS, PLATFORM_CATEGORIES }), 'agentBuild8');
  });
});

describe('agentVsWorkflow content', () => {
  it('defines the four comparison rows', () => {
    assert.equal(ROWS.length, 4);
    assert.deepEqual(ROWS.map((r) => r.label), ['Concept', 'Architecture', 'Execution Flow', 'Runtime']);
  });

  it('agent loop and workflow chain describe opposite execution shapes', () => {
    assert.deepEqual(AGENT_LOOP.map((s) => s.label), ['Perceive', 'Plan', 'Act', 'Observe']);
    assert.equal(WORKFLOW_CHAIN.length, 5);
    assert.equal(WORKFLOW_CHAIN[0].label, 'Trigger');
    assert.equal(WORKFLOW_CHAIN.at(-1).label, 'Final output');
    assert.ok(WORKFLOW_CHAIN.slice(1, -1).every((s) => s.label === 'Execute'), 'middle stages execute in order');
  });

  it('architecture data names both sides completely', () => {
    assert.ok(AGENT_ARCH.core && AGENT_ARCH.memory && AGENT_ARCH.input);
    assert.equal(AGENT_ARCH.tools.length, 4);
    assert.ok(WORKFLOW_ARCH.orchestrator && WORKFLOW_ARCH.orchestratorSub);
    assert.equal(WORKFLOW_ARCH.chain.length, 6);
    assert.equal(WORKFLOW_ARCH.chain[0].label, 'Input');
    assert.equal(WORKFLOW_ARCH.chain.at(-1).label, 'Output');
  });

  it('runtimes list 4 frameworks and 4 traits each', () => {
    for (const side of ['agent', 'workflow']) {
      assert.equal(RUNTIMES[side].items.length, 4, `${side} runtimes`);
      assert.equal(RUNTIMES[side].traits.length, 4, `${side} traits`);
      assert.ok(RUNTIMES[side].label.length > 0);
    }
  });

  it('decision test names both outcomes and both option sets', () => {
    assert.match(DECISION_TEST, /pseudocode/i);
    assert.match(DECISION_TEST, /workflow/i);
    assert.match(DECISION_TEST, /agent/i);
    assert.equal(WHEN.workflow.length, 3);
    assert.equal(WHEN.agent.length, 3);
    assert.ok(MISTAKE.length > 0);
    assert.ok(HEADLINE.agent && HEADLINE.workflow);
    assert.ok(CONCEPT.agent && CONCEPT.workflow);
  });

  it('carries no URLs, copyright, author, or source watermark', () => {
    assertClean(JSON.stringify({
      HEADLINE, CONCEPT, ROWS, AGENT_ARCH, WORKFLOW_ARCH,
      AGENT_LOOP, WORKFLOW_CHAIN, RUNTIMES, DECISION_TEST, WHEN, MISTAKE,
    }), 'agentVsWorkflow');
  });
});
