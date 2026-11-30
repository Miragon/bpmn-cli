import { afterAll, describe, expect, it } from 'vitest';
import { DiagramDrawing, DrawingSnapshot } from '../../src/drawing/index.js';
import { applyToXml, validateXml } from '../../src/index.js';
import { ChangeSet, DocumentWriter } from '../../src/model/index.js';
import type { OperationInput } from '../../src/operations/index.js';
import { Fixtures } from '../support/Fixtures.js';
import { FlowConnectionSide } from './FlowConnectionSide.js';

const RULE = '@miragon/rules/flow-connection-side';
const ANTI_PATTERNS = new Set(['W_IMPLICIT_SPLIT', 'W_IMPLICIT_JOIN', 'W_GATEWAY_JOIN_FORK']);
const MAX_FIXES = 50;
const { findings } = JSON.parse(Fixtures.text('drawing/full/flow-connection-side.json')) as { findings: Record<string, number> };
const { scores } = JSON.parse(Fixtures.text('drawing/full/main-scenario-scores.json')) as { scores: Record<string, number> };
const scenarios = Object.keys(scores);

// The rule assumes a model without an implicit split, an implicit join or a mixed gateway, so each scenario is
// linted after the `fix` of those warnings; the scenario files themselves keep testing the layout's robustness.
async function withoutAntiPatterns(scenario: string): Promise<string> {
  let xml = Fixtures.text(scenario);
  for (let applied = 0; applied < MAX_FIXES; applied++) {
    const fix = (await validateXml(xml)).findings.find(({ code, fix }) => fix && ANTI_PATTERNS.has(code))?.fix;
    if (!fix) {
      return xml;
    }
    ({ xml } = await applyToXml(xml, [fix as OperationInput]));
  }
  throw new Error(`${scenario} still has an anti-pattern after ${MAX_FIXES} fixes`);
}

describe(`the layout under ${RULE}`, () => {
  const counted = new Map<string, number>();

  it('holds every scenario', () => {
    expect(Object.keys(findings).sort()).toEqual([...scenarios].sort());
  });

  it('counts the flows a drawing docks on the wrong side, so a quiet rule cannot pass for a clean layout', async () => {
    expect(await FlowConnectionSide.reportsOn(Fixtures.text('layout/lanes__complaint-t2.bpmn'))).toHaveLength(6);
  });

  it.each(scenarios)('lays out %s', async (scenario) => {
    const document = await Fixtures.parse(await withoutAntiPatterns(scenario));

    await new DiagramDrawing(document).update(DrawingSnapshot.of(document), new ChangeSet(), [{ op: 'layout' }]);

    counted.set(scenario, (await FlowConnectionSide.reportsOn(await new DocumentWriter().plain(document))).length);
  });

  afterAll(() => {
    const higher = [...counted].filter(([scenario, count]) => count > (findings[scenario] ?? 0)).map(([scenario, count]) => `${scenario}: ${count}, recorded ${findings[scenario]}`);
    const total = [...counted.values()].reduce((sum, count) => sum + count, 0);
    const recorded = Object.values(findings).reduce((sum, count) => sum + count, 0);

    expect(total, `findings over ${counted.size} scenarios; higher than recorded:\n${higher.join('\n')}`).toBeLessThanOrEqual(recorded);
  });
});
