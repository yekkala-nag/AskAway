import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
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
} from '../src/chatbotAgentSteps/chatbotAgentStepsContent.js';

describe('chatbotAgentSteps content', () => {
  it('has the ten steps in order, each with a rule', () => {
    assert.equal(STEPS.length, 10);
    assert.deepEqual(STEPS.map((s) => s.n), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const step of STEPS) {
      assert.ok(step.title.length > 0, `step ${step.n} has a title`);
      assert.ok(step.rule.length > 0, `step ${step.n} has a rule`);
      assert.ok(step.examples.length >= 3, `step ${step.n} has examples`);
    }
  });

  it('architecture diagrams reference only boxes that exist', () => {
    for (const arch of [COMPLETE_ARCH, PROD_ARCH]) {
      assert.ok(arch.lanes.length >= 4, `${arch.label} has lanes`);
      assert.ok(arch.branches.length >= 3, `${arch.label} has branches`);
      assert.equal(arch.tail.at(-1).label, 'Final response', `${arch.label} ends in a response`);
      for (const b of arch.branches) assert.ok(b.label && b.sub, 'branch labelled');
    }
    assert.equal(INDEX_PHASES.length, 5);
    assert.equal(RETRIEVE_PHASES.length, 5);
    assert.equal(GUARDRAIL_FLOW.length, 5);
    assert.equal(FORMULA_PARTS.length, 8);
    assert.equal(CHATBOT_VS_AGENT.length, 5);
  });

  it('carries no URLs, copyright, author, or publisher references', () => {
    const text = JSON.stringify({
      STEPS, INDEX_PHASES, RETRIEVE_PHASES, GUARDRAIL_FLOW,
      COMPLETE_ARCH, PROD_ARCH, FORMULA_PARTS, CHATBOT_VS_AGENT,
    });
    assert.ok(!/https?:\/\//i.test(text), 'no URLs');
    assert.ok(!/©|®|™|copyright/i.test(text), 'no copyright marks');
    assert.ok(!/\bwritten by\b|\bauthor\b|\bpublisher\b/i.test(text), 'no author/publisher credits');
  });
});

describe('chatbotAgentSteps riskVerdict', () => {
  it('routes destructive and money actions to human approval', () => {
    for (const action of ['refund a payment', 'delete my account', 'purchase $900 of stock', 'transfer funds', 'close account']) {
      const v = riskVerdict(action);
      assert.equal(v.risk, 'high', `"${action}" is high risk`);
      assert.equal(v.route, 'Human approval required');
      assert.ok(v.keyword, 'matched keyword reported');
    }
  });

  it('routes read-only actions to automatic execution', () => {
    for (const action of ['check order status', 'search products', 'what is my balance']) {
      const v = riskVerdict(action);
      assert.equal(v.risk, 'low', `"${action}" is low risk`);
      assert.equal(v.route, 'Execute automatically');
      assert.equal(v.keyword, null);
    }
  });

  it('is case-insensitive and safe on empty input', () => {
    assert.equal(riskVerdict('DELETE everything').risk, 'high');
    assert.equal(riskVerdict('').risk, 'low');
    assert.equal(riskVerdict(null).risk, 'low');
    assert.equal(riskVerdict(undefined).risk, 'low');
  });
});

describe('chatbotAgentSteps indexCostEstimate', () => {
  it('computes embed time at 4 ms per chunk', () => {
    assert.deepEqual(indexCostEstimate(5000), { chunks: 5000, ms: 20000, minutes: 0.3 });
    assert.equal(indexCostEstimate(0).ms, 0);
  });

  it('rejects invalid chunk counts instead of returning NaN', () => {
    for (const bad of [-1, NaN, 'many', null, undefined]) {
      const est = indexCostEstimate(bad);
      assert.equal(est.chunks, 0);
      assert.equal(est.ms, 0);
      assert.ok(Number.isFinite(est.minutes));
    }
  });
});
