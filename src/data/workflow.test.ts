import test from 'node:test';
import assert from 'node:assert/strict';
import { PROTOTYPING_FLOW_STEPS, VIBE_CODING_PRINCIPLES } from './workflow';

test('PROTOTYPING_FLOW_STEPS include i 5 step completi da Intenzione a Cloudflare Workers & Pages', () => {
  assert.equal(PROTOTYPING_FLOW_STEPS.length, 5);
  assert.deepEqual(
    PROTOTYPING_FLOW_STEPS.map((s) => s.step),
    ['01', '02', '03', '04', '05'],
  );
  assert.match(PROTOTYPING_FLOW_STEPS[3].title, /GitHub/i);
  assert.match(
    PROTOTYPING_FLOW_STEPS[4].title,
    /Cloudflare Workers & Pages/i,
  );
  assert.ok(
    PROTOTYPING_FLOW_STEPS.every(
      (s) => s.compactDetail.length > 0 && s.expandedDetail.length > s.compactDetail.length,
    ),
  );
});

test('VIBE_CODING_PRINCIPLES copre il flusso cloud AI Studio -> GitHub -> Cloudflare', () => {
  assert.equal(VIBE_CODING_PRINCIPLES.length, 3);
  const combinedText = VIBE_CODING_PRINCIPLES.map(
    (p) => `${p.title} ${p.description}`,
  ).join(' ');
  assert.match(combinedText, /Google AI Studio/i);
  assert.match(combinedText, /GitHub/i);
  assert.match(combinedText, /Cloudflare/i);
});
