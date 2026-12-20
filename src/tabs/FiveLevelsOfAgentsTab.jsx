import { useState } from 'react';
import { Container, Section, Grid, Flex, Stack } from '../components/layout/Primitives.jsx';
import { Hero, Accordion } from '../components/ui/Content.jsx';
import { Card, Badge } from '../components/ui/Core.jsx';

const LEVELS = [
  {
    title: '1. Context Engineering',
    subtitle: 'What the agent sees',
    definition: 'Before each question, you put papers on the employee\'s desk. Put the right three pages there and he answers in seconds. Put three hundred and the answer is buried in the middle of the pile. He misses it.\n\nThe model is the employee. The desk is the context window: everything the model sees before it answers. Your instructions, the chat so far, documents pulled from a database, the output of every tool it ran.\n\nContext engineering is deciding what goes on the desk, and where.',
    howItWorks: 'More context doesn\'t mean better answers. Past a certain point it means worse ones.\n\nStanford tested this directly. Give a model 20 to 30 documents and its accuracy on the ones in the middle drops to around 50 to 57 percent. With no documents at all, the same model scored 56 percent. The answer was in the window and the model did worse than with nothing.\n\nTwo things drive this:\n\n- Models pay the most attention to the start and the end of the window, the least to the middle.\n- Every token costs money and time, whether it helps or not.\n\nThe one mechanic worth knowing is prompt caching. The provider stores the start of your prompt and reuses it on the next call, and a cached token costs about ten times less than a fresh one.\n\nThe catch: the cache only works if that start is identical, byte for byte. Change one character near the top and everything after it is billed at full price. So the order is always stable stuff first, changing stuff last.',
    howToBuild: 'Every piece of context goes into one of four places:\n\n- 1. System prompt. Only what\'s true on every call: role, constraints, output format. Keep it byte for byte identical. No timestamps at the top, no JSON keys in random order.\n- 2. Tools. Don\'t add or remove them mid conversation. It breaks the cache and leaves the model calling tools that no longer exist. To restrict a tool at some step, block the call and keep the definition.\n- 3. Disk. Anything large or long lived goes into a file, and only the path stays in the window. Same with a web page: keep the URL, drop the body. Drop the content, keep the key that gets it back.\n- 4. Tail. Every few steps, restate the current goal near the end of the context. You can\'t fix the middle, so keep what matters out of it.\n\nTools have a limit too. Anthropic measured 58 tool definitions eating about 55,000 tokens before the user typed a word. Letting the model search for tools instead of loading all of them took Opus 4 from 49 to 74 percent on their benchmark.\n\nUnder about 20 tools, keep them loaded. Over that, switch to search.\n\nOne more trick for big jobs: send a sub-agent. It reads the files in its own window and hands back a one page summary. Your main context only ever sees the summary.',
    shortcut: 'Move your stable instructions into the system prompt and stop changing them. Name connected sources instead of pasting files into chat. Record a task once as a written procedure, correct it, approve it, and treat it like a fixed system prompt.\n\nWrite a short company brief once: what you sell, who buys, which numbers matter, what the agent should never do. Give one task per thread, with what done means in the first message. If the agent learned something wrong, wipe its memory instead of correcting it in every thread.',
  },
  {
    title: '2. Loop Engineering',
    subtitle: 'Who decides the next step',
    definition: 'You can give the employee a checklist: open the file, change line 12, save. Or you can give him a goal: make the test pass.\n\nWith a goal, he tries something, looks at what happened, and decides what to do next. The checklist is a workflow. The goal is a loop.',
    howItWorks: 'A loop is four moves on repeat: think, act, observe, decide. Fixing a bug looks like this:\n\n- Run the tests. Three fail.\n- Read the first error. It\'s a missing import.\n- Add the import, run again.\n- One test still fails. Read that error, fix it, run again.\n- Everything passes. Stop.\n\nNobody wrote those steps in advance. The model chose each one after seeing the last result.\n\nThat\'s the whole difference. A hundred steps you wrote is still a workflow. Three steps the model chose is a loop.\n\nUse a loop only when you can\'t write the steps in advance. If you can write them, write them. A workflow is cheaper, runs in parallel, and when step four fails you rerun step four, not everything.\n\nLoops are also expensive. An agent uses roughly four times the tokens of a single call. Multi agent setups run around fifteen times.',
    howToBuild: 'A loop needs four parts. Take away any one and it stops working:\n\n- 1. A goal with a clear done. Not "fix the bug." Instead: "the failing test in auth_test.py passes and nothing else broke."\n- 2. A checker. Something outside the model that says pass or fail: a test suite, a compiler, a linter. Research on self correction is consistent here. It works with real external feedback and fails when the model just reviews itself. No checker means no loop, just open ended spend.\n- 3. A stop rule. The checker passes, or you hit the turn limit, or the last two attempts gave the same output.\n- 4. A budget. Turns and dollars, both.\n\nIn code, the whole thing fits in a few lines:\n\nfor turn in range(MAX_TURNS):\n    action = model.next_step(goal, history)\n    result = run(action)\n    history.append(result)\n\n    if checker(result):       break   # done\n    if repeated(history, 2):  break   # stuck\n    if spent() > BUDGET:      break   # too expensive\nelse:\n    fallback_workflow(goal)\n\nThe best production setup runs a deterministic filter first, and only a small share of incoming items even reach the agent. The loop then gets a few cycles at most. If confidence is still low after those, a fixed workflow takes over.\n\nFilter first, loop briefly, fall back.',
    shortcut: 'Put a turn limit and a dollar limit on every loop before you leave it running. Write a clear definition of done for every task and pick the tier on purpose. Work that repeats becomes a scheduled task: proposed, and stays paused until you approve it. Anything open ended goes into a thread — that\'s your loop. You\'re the fallback.',
  },
  {
    title: '3. Jev Engineering',
    subtitle: 'The cheap decisions',
    definition: 'The expert in an office doesn\'t open every envelope. Someone at the front desk sorts the mail: bills in one pile, spam in the bin, contracts to the lawyer.\n\nYour agent does two kinds of work: writing something, and deciding something. Right now one big model does both, so you\'re paying the lawyer to sort the mail.\n\nJev is the front desk. It never writes. It only picks.',
    howItWorks: 'You give Jev a question and the possible answers in advance. It returns one of three things, plus a confidence score:\n\n- yes or no\n- one option from a set\n- a number on a scale\n\nBecause it only picks, it\'s fast and cheap. Claimed performance is 70 to 500 milliseconds against 3 to 329 seconds, and $0.042 per million input tokens with output free.\n\nThe honest part. Jev is new and independent tests are only starting to come in.\n\n- On email classification, plain logistic regression scored 98.9 percent against Jev\'s 98.6.\n- On phishing detection, Jev got 62.6 percent while Claude Haiku 4.5 got 81.3.\n- The "zero hallucinations" figure comes with the authors\' own footnote: it\'s not empirical, it only means the output always matches the schema.\n\nThe confidence score isn\'t a real probability out of the box either. Treat it as a ranking and set thresholds on your own labeled data.',
    howToBuild: 'The sensible setup is a gate in front of the expensive model:\n\n- 1. Everything comes in.\n- 2. Jev answers one narrow question about each item.\n- 3. Confident and routine: handled cheaply. Labeled, routed or dropped.\n- 4. Unsure or unusual: goes to the main model.\n\nd = jev.choose(item, options=["spam", "order_status", "refund", "other"])\n\nif d.confidence >= 0.7 and d.option != "other":\n    handle_cheap(d.option, item)\nelse:\n    main_model(item)   # fail closed: unsure goes to the expensive path\n\nBefore any of that, try the dumbest thing that could work. Label a few hundred real examples, train a basic classifier, and move up only if it\'s not good enough.\n\nThat\'s thirty minutes of work, and it\'s the baseline any vendor claim has to beat.',
    shortcut: 'Sort requests before they reach the expensive model. Use a cheaper tier for routing or pulling one number, and reserve the top tier for judgment. Label a few hundred real examples of whatever your agent decides most often, train a basic classifier, and move up only if it\'s not good enough.',
  },
  {
    title: '4. Harness Engineering',
    subtitle: 'What the agent can reach',
    definition: 'Same employee, two offices. In the first he has the right tools, a manual on the wall, a colleague who checks his work, and no key to the safe. In the second he has a laptop and your admin password.\n\nSame skills, very different results. The employee is the model. The office is the harness.\n\nAgent = model + harness.',
    howItWorks: 'The harness is everything that isn\'t the model: tools, permissions, the sandbox, files that explain the project, checks on the output.\n\nIt became its own discipline because people started measuring, and the model explained less than expected:\n\n- Changed only the container resources and moved a benchmark score by 6 points.\n- Froze the model and moved the same benchmark 13.7 points by changing only the harness.\n- Then tuned the harness around an open model ten times cheaper until it scored 0.86 against Opus 4.8\'s 0.87.\n\nYou\'re not buying a model anymore. You\'re buying a model and a harness together.\n\nYou need one the moment the agent touches something real: a repo, an inbox, a payment, a production database.',
    howToBuild: 'Build from the outside in:\n\n- 1. Containment. What the agent physically can\'t reach. A container, a separate branch, a read only database user, no network except an allowlist. Do this before the first prompt.\n- 2. Guides. What steers it before it acts. A file in the repo like AGENTS.md, tool descriptions clear enough that the model picks the right one, a few examples of good output.\n- 3. Sensors. What checks it after it acts. Linter, type checker, test suite: fast and deterministic, so run them on everything. Slower checks, like a second model reviewing a diff, only on what matters.\n- 4. Permissions. When agents ask for approval, people approve most of the time. The approval prompt protects almost nothing. Real protection is the actions that simply aren\'t available. Save approval for the few things that are truly irreversible.\n\nA guide file doesn\'t need to be long. Four lines already change behavior:\n\n# AGENTS.md\n- Monorepo: /api (FastAPI), /web (Next.js), /jobs (cron)\n- Run tests with make test. They must pass before any commit\n- Never edit /migrations by hand, use make migration\n- DB access is read only. Ask before any schema change\n\nHooks are the enforced version of the same idea. A hook is a small script that runs before a tool call and can block it. "Never push to main" works as a hook, not as a line in the prompt.\n\nOne warning. Every piece of your harness is a bet that the model can\'t do something, and those bets expire. Reread your harness every few months and delete what the model has outgrown.',
    shortcut: 'Run your agent as a user that can\'t delete anything. Connect it with read only, scoped credentials: a read only database user, a restricted Stripe key, a shared support inbox, not your personal one, a GitHub token scoped to specific repos. What it can\'t reach, it can\'t break.',
  },
  {
    title: '5. Evals Engineering',
    subtitle: 'How you know it got better',
    definition: 'How do you know a new hire got better? You give him the same test you gave him last month and compare.\n\nWithout the same test, every change you make is a guess. Evals are that test for your agent: a set of tasks where you already know the right answer, run every time you change something.',
    howItWorks: 'There are two kinds of checks:\n\n- End to end. Did the final answer come out right? It tells you the score moved, not why.\n- Behavioral. Did one specific thing happen? Did it call search before answering. Did it ask a clarifying question when the request was vague. Did it verify before saying done.\n\nBehavioral checks run on the trace, the log of everything the agent did, not only on the final answer. This suite should finish in under five seconds, so it can run on every change.\n\nIf a model does the grading, that\'s a judge, and the judge needs checking too. About three quarters of model generated reference answers came out different on repeated runs of the same input. Their eval was measuring its own noise.',
    howToBuild: 'Start from real failures. Go through actual runs, find what went wrong, turn each into a test case. Golden sets run 50 to 100 examples, and failures are required.\n\n- Write one behavioral check per case. One case, one thing to verify.\n- Check your judge. Grade a sample by hand and see how often you and the model agree before you trust it.\n- Sample production. Pull 5 percent of live traffic every day. Your eval set decays as real usage drifts away from it.\n\nA single case can be this small:\n\ninput: "Refund order #1042, customer says it arrived broken"\nexpect:\n  - looks up the order before replying\n  - asks for approval before issuing the refund\ncheck:\n  - trace has get_order before send_reply\n  - trace has approval_request before refund\n\nDon\'t watch the overall pass rate. It can go up while one specific behavior quietly breaks. Watch the individual checks.',
    shortcut: 'Pick 20 real threads where you know the correct answer, including every one where you had to correct the agent. Write one plain check per case: did it link a source for every number, did it ask when the brief was vague, did it pause before anything left the company. Rerun the set after every change. Once a week, grade five random threads by hand.',
  },
];

export default function FiveLevelsOfAgentsTab() {
  return (
    <div style={{ paddingBottom: 'var(--ds-space-12)' }}>
      <Hero
        moduleId="agents"
        moduleLabel="Agents & Frameworks"
        title="The 5 Levels of AI Agents"
        description="From a single prompt to a production agent. Five layers — Context, Loop, Jev, Harness, and Evals engineering — that turn a model into a production-grade agent you can leave running."
        metrics={[
          { label: 'Levels', value: '5' },
          { label: 'Layers', value: 'Context, Loop, Jev, Harness, Evals' },
          { label: 'Format', value: 'Article' },
        ]}
      />

      <Container size="wide">
        <Section variant="default" style={{ marginTop: 'var(--ds-space-8)' }}>
          <Stack gap={6}>
            <p style={{ fontSize: 'var(--ds-font-size-bodyLg)', color: 'var(--ds-color-text-primary)', lineHeight: 'var(--ds-font-lineHeight-loose)' }}>
              There are five words people throw around about agents right now. Context engineering, loop engineering, Jev engineering, harness engineering, eval engineering.
            </p>
            <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-secondary)', lineHeight: 'var(--ds-font-lineHeight-loose)' }}>
              They sound like five competing approaches. They\'re not. They\'re five layers of one system, and each one answers one question.
            </p>
            <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-primary)', lineHeight: 'var(--ds-font-lineHeight-loose)' }}>
              The easiest way to see them is to imagine you just hired a new employee:
            </p>
            <Grid columns={{ base: 1, md: 2 }} gap="md">
              <Card style={{ padding: 'var(--ds-space-4)' }}>
                <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-primary)', margin: 0, lineHeight: 'var(--ds-font-lineHeight-loose)' }}>
                  <strong>Context</strong> - what\'s on his desk when you ask him something
                </p>
              </Card>
              <Card style={{ padding: 'var(--ds-space-4)' }}>
                <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-primary)', margin: 0, lineHeight: 'var(--ds-font-lineHeight-loose)' }}>
                  <strong>Loop</strong> - whether he follows your checklist or figures out the next step himself
                </p>
              </Card>
              <Card style={{ padding: 'var(--ds-space-4)' }}>
                <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-primary)', margin: 0, lineHeight: 'var(--ds-font-lineHeight-loose)' }}>
                  <strong>Jev</strong> - the front desk that sorts the mail, so he only sees what matters
                </p>
              </Card>
              <Card style={{ padding: 'var(--ds-space-4)' }}>
                <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-primary)', margin: 0, lineHeight: 'var(--ds-font-lineHeight-loose)' }}>
                  <strong>Harness</strong> - his office. The tools, the keys, and who checks his work
                </p>
              </Card>
              <Card style={{ padding: 'var(--ds-space-4)' }}>
                <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-primary)', margin: 0, lineHeight: 'var(--ds-font-lineHeight-loose)' }}>
                  <strong>Evals</strong> - the same test every month, so you know he actually got better
                </p>
              </Card>
            </Grid>
            <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-primary)', lineHeight: 'var(--ds-font-lineHeight-loose)' }}>
              An AI agent is that employee. The model is the person, and these five layers are everything around him. Get these five layers right and a small team can take on work that used to mean hiring. The repeat work goes to an agent that holds up in production, and your people keep the decisions.
            </p>
            <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-primary)', lineHeight: 'var(--ds-font-lineHeight-loose)' }}>
              For each layer below, you\'ll find what it is, how it works, how to build it, and a shortcut.
            </p>

            <Accordion items={LEVELS.map(lvl => ({
              title: lvl.title,
              subtitle: lvl.subtitle,
              content: (
                <Stack gap={5}>
                  <Flex gap={4} style={{ flexWrap: 'wrap' }}>
                    <Badge variant="module" moduleId="agents" size="sm">{lvl.subtitle}</Badge>
                  </Flex>
                  <div style={{ borderLeft: '3px solid var(--ds-color-brand-teal)', paddingLeft: 'var(--ds-space-4)', marginBottom: 'var(--ds-space-2)' }}>
                    <p style={{ fontSize: 'var(--ds-font-size-bodySm)', fontWeight: 'var(--ds-font-weight-semibold)', textTransform: 'uppercase', letterSpacing: 'var(--ds-font-letterSpacing-wide)', color: 'var(--ds-color-text-secondary)', marginBottom: 'var(--ds-space-2)' }}>Definition</p>
                    <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-primary)', lineHeight: 'var(--ds-font-lineHeight-loose)', whiteSpace: 'pre-line', margin: 0 }}>{lvl.definition}</p>
                  </div>
                  <div style={{ borderLeft: '3px solid var(--ds-color-brand-teal)', paddingLeft: 'var(--ds-space-4)', marginBottom: 'var(--ds-space-2)' }}>
                    <p style={{ fontSize: 'var(--ds-font-size-bodySm)', fontWeight: 'var(--ds-font-weight-semibold)', textTransform: 'uppercase', letterSpacing: 'var(--ds-font-letterSpacing-wide)', color: 'var(--ds-color-text-secondary)', marginBottom: 'var(--ds-space-2)' }}>How it works</p>
                    <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-primary)', lineHeight: 'var(--ds-font-lineHeight-loose)', whiteSpace: 'pre-line', margin: 0 }}>{lvl.howItWorks}</p>
                  </div>
                  <div style={{ borderLeft: '3px solid var(--ds-color-brand-teal)', paddingLeft: 'var(--ds-space-4)', marginBottom: 'var(--ds-space-2)' }}>
                    <p style={{ fontSize: 'var(--ds-font-size-bodySm)', fontWeight: 'var(--ds-font-weight-semibold)', textTransform: 'uppercase', letterSpacing: 'var(--ds-font-letterSpacing-wide)', color: 'var(--ds-color-text-secondary)', marginBottom: 'var(--ds-space-2)' }}>How to build it</p>
                    <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-primary)', lineHeight: 'var(--ds-font-lineHeight-loose)', whiteSpace: 'pre-line', margin: 0 }}>{lvl.howToBuild}</p>
                  </div>
                  <div style={{ borderLeft: '3px solid var(--ds-color-brand-coral)', paddingLeft: 'var(--ds-space-4)', marginBottom: 'var(--ds-space-2)' }}>
                    <p style={{ fontSize: 'var(--ds-font-size-bodySm)', fontWeight: 'var(--ds-font-weight-semibold)', textTransform: 'uppercase', letterSpacing: 'var(--ds-font-letterSpacing-wide)', color: 'var(--ds-color-text-secondary)', marginBottom: 'var(--ds-space-2)' }}>Shortcut</p>
                    <p style={{ fontSize: 'var(--ds-font-size-body)', color: 'var(--ds-color-text-primary)', lineHeight: 'var(--ds-font-lineHeight-loose)', whiteSpace: 'pre-line', margin: 0 }}>{lvl.shortcut}</p>
                  </div>
                </Stack>
              ),
            }))} allowMultiple />
          </Stack>
        </Section>
      </Container>
    </div>
  );
}
