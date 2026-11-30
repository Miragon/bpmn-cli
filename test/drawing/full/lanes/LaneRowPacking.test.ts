import { describe, expect, it } from 'vitest';
import { LaneRowPacking } from '../../../../src/drawing/full/lanes/LaneRowPacking.js';
import type { LaneBand } from '../../../../src/drawing/full/lanes/LaneTree.js';
import { ScopeSketch } from '../../../support/ScopeSketch.js';

describe('LaneRowPacking', () => {
  type Place = [id: string, row: number, layer: number];

  function sketched(lanes: Place[][], flows: [string, string][] = []) {
    const sketch = new ScopeSketch();
    for (const [id, , layer] of lanes.flat()) {
      sketch.node(id.startsWith('g') ? 'gateway' : 'task', id, 0, 0, { layer });
    }
    for (const [id, row] of lanes.flat()) {
      sketch.at(id).row = row;
    }
    for (const [source, target] of flows) {
      sketch.flow(source, target);
    }
    const leaves: LaneBand[] = lanes.map((places, index) => ({ el: ScopeSketch.element('bpmn:Lane', `lane${index}`), id: `lane${index}`, nodes: places.map(([id]) => sketch.at(id)), subs: [], children: [], y: 0, height: 0 }));
    return (lane: number): string[][] => new LaneRowPacking(leaves).rowsOf(leaves[lane]!).map((row) => row.map((node) => node.id));
  }

  it('shares a row between branches that take different columns', () => {
    const rowsOf = sketched([[['main', 0, 0], ['early', 1, 2], ['late', 2, 4]]]);

    expect(rowsOf(0)).toEqual([['main', 'early', 'late']]);
  });

  it('keeps a branch off the row of the gateway it leaves', () => {
    const rowsOf = sketched([[['gFork', 0, 0], ['branch', 1, 1]]], [['gFork', 'branch']]);

    expect(rowsOf(0)).toEqual([['gFork'], ['branch']]);
  });

  it('keeps a branch below a branch it shares a column with', () => {
    const rowsOf = sketched([[['first', 0, 0], ['wide', 1, 0], ['wideEnd', 1, 3], ['under', 2, 3]]]);

    expect(rowsOf(0)).toEqual([['first'], ['wide', 'wideEnd'], ['under']]);
  });

  it('puts a branch entered from a lane below at the bottom of its lane', () => {
    const rowsOf = sketched(
      [
        [['main', 0, 0], ['mainEnd', 0, 3], ['side', 1, 5], ['raised', 2, 6]],
        [['below', 0, 5]],
      ],
      [['below', 'raised']],
    );

    expect(rowsOf(0)).toEqual([['main', 'mainEnd', 'side'], ['raised']]);
  });

  it('lifts a lone branch from below into the lowest row when its columns are free', () => {
    const rowsOf = sketched([[['main', 0, 0], ['mainEnd', 0, 1], ['lone', 1, 3]], [['below', 0, 2]]], [['below', 'lone']]);

    expect(rowsOf(0)).toEqual([['main', 'mainEnd', 'lone']]);
  });

  it('keeps a branch from below out of a row its flow would rise through', () => {
    const rowsOf = sketched(
      [
        [['main', 0, 0], ['mainEnd', 0, 1], ['other', 1, 1], ['otherEnd', 1, 2], ['lone', 2, 3]],
        [['below', 0, 2]],
      ],
      [['below', 'lone']],
    );

    expect(rowsOf(0)).toEqual([['main', 'mainEnd'], ['other', 'otherEnd'], ['lone']]);
  });
});
