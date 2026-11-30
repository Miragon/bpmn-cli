import type { GEdge, GNode } from '../scopes/GNode.js';
import type { LaneBand } from './LaneTree.js';

type Span = readonly [low: number, high: number];

interface Slot {
  spans: Span[];
  nodes: GNode[];
}

export class LaneRowPacking {
  constructor(private readonly leaves: readonly LaneBand[]) {}

  private static meets([low, high]: Span, [otherLow, otherHigh]: Span): boolean {
    return low <= otherHigh && otherLow <= high;
  }

  private static forward(edges: readonly GEdge[]): GEdge[] {
    return edges.filter((edge) => !edge.back);
  }

  rowsOf(lane: LaneBand): GNode[][] {
    const rows = [...new Set(lane.nodes.map((node) => node.row))].sort((first, second) => first - second);
    const branches = rows.map((row) => lane.nodes.filter((node) => node.row === row));
    const fromBelow = branches.filter((branch) => this.isEnteredFromBelow(branch, lane));
    const others = branches.filter((branch) => !fromBelow.includes(branch));
    return [...this.packed(others, lane), ...this.packed([...fromBelow].reverse(), lane).reverse()];
  }

  private laneIndexOf(node: GNode): number {
    return this.leaves.findIndex((leaf) => leaf.nodes.includes(node.host ?? node));
  }

  private isEnteredFromBelow(branch: readonly GNode[], lane: LaneBand): boolean {
    const laneIndex = this.leaves.indexOf(lane);
    const sources = branch.flatMap((node) => LaneRowPacking.forward(node.in).map((edge) => edge.source)).filter((source) => !branch.includes(source.host ?? source));
    return sources.length > 0 && sources.every((source) => this.laneIndexOf(source) > laneIndex);
  }

  private packed(branches: readonly GNode[][], lane: LaneBand): GNode[][] {
    const slots: Slot[] = [];
    for (const branch of branches) {
      const span = this.spanOf(branch, lane);
      const lowestFree = slots.reduce((index, slot, at) => (slot.spans.some((taken) => LaneRowPacking.meets(span, taken)) ? at + 1 : index), 0);
      const slot = slots.slice(lowestFree).find((candidate) => !candidate.spans.some((taken) => LaneRowPacking.meets(span, taken))) ?? slots[slots.push({ spans: [], nodes: [] }) - 1]!;
      slot.spans.push(span);
      slot.nodes.push(...branch);
    }
    return slots.map((slot) => slot.nodes);
  }

  private spanOf(branch: readonly GNode[], lane: LaneBand): Span {
    const neighbours = branch.flatMap((node) => [...LaneRowPacking.forward(node.in).map((edge) => edge.source), ...LaneRowPacking.forward(node.out).map((edge) => edge.target)].filter((other) => other.row !== node.row && lane.nodes.includes(other.host ?? other)));
    const layers = [...branch, ...neighbours].map((node) => node.layer);
    return [Math.min(...layers), Math.max(...layers)];
  }
}
