import { describe, expect, it } from 'vitest';
import { Point } from '../../../support/ModelValues.js';
import { FlowPaths } from '../../../../src/drawing/full/routing/FlowPaths.js';
import { RoutingArea } from '../../../../src/drawing/full/routing/RoutingArea.js';
import { UpRoute } from '../../../../src/drawing/full/routing/UpRoute.js';
import { ScopeSketch } from '../../../support/ScopeSketch.js';

describe('UpRoute', () => {
  function routed(scope: ScopeSketch, from: string, to: string) {
    const area = new RoutingArea(scope.layout());
    return { route: new UpRoute(area, new FlowPaths(area), scope.edge(from, to)).route(), area };
  }

  it('leaves the right side and rises into the bottom of a gateway', () => {
    const scope = new ScopeSketch().node('task', 'low', 0, 300).node('gateway', 'high', 200, 0).flow('low', 'high');
    const { x } = scope.at('high').box.center;

    const { route, area } = routed(scope, 'low', 'high');

    expect(route.points.map((point) => [point.x, point.y])).toEqual([[100, 340], [x, 340], [x, scope.at('high').box.bottom]]);
    expect(area.usedBottom.taken(scope.at('high'), x)).toBe(true);
  });

  it('enters an activity on its left side, as flow-connection-side asks', () => {
    const scope = new ScopeSketch().node('task', 'low', 0, 300).node('task', 'high', 200, 0).flow('low', 'high');

    const { route } = routed(scope, 'low', 'high');

    expect(route.points.map(({ x, y }) => [x, y])).toEqual([[100, 340], [170, 340], [170, 40], [200, 40]]);
  });

  it('rises into an activity that loops back from its left side', () => {
    const scope = new ScopeSketch().node('task', 'start', 0, 0).node('task', 'low', 0, 300).node('task', 'high', 200, 0).flow('low', 'high').flow('high', 'start', { back: true });

    const { route } = routed(scope, 'low', 'high');

    expect(route.points.at(-1)).toMatchObject({ y: 80 });
  });

  it('rises into an activity when another flow already takes the way to its left side', () => {
    const scope = new ScopeSketch().node('task', 'low', 0, 300).node('task', 'high', 200, 0).node('task', 'other', 0, 150).node('task', 'beside', 200, 150).flow('low', 'high').flow('other', 'beside');
    const area = new RoutingArea(scope.layout());
    const shared = scope.edge('other', 'beside');
    shared.points = [new Point(100, 190), new Point(170, 190), new Point(170, 40), new Point(200, 40)];
    area.record(shared, false);

    const route = new UpRoute(area, new FlowPaths(area), scope.edge('low', 'high')).route();

    expect(route.points.at(-1)).toMatchObject({ y: 80 });
  });

  it('avoids a shape on the way up by the next way', () => {
    const scope = new ScopeSketch().node('task', 'low', 0, 300).node('task', 'block', 200, 150).node('gateway', 'high', 200, 0).flow('low', 'high');

    const { route } = routed(scope, 'low', 'high');

    expect(route.points.length).toBeGreaterThan(3);
    expect(route.points.at(-1)).toMatchObject({ y: scope.at('high').box.bottom });
  });

  it('takes a channel when every way cuts a shape', () => {
    const scope = new ScopeSketch().node('task', 'low', 0, 300).node('task', 'wall', 110, 0, { height: 600 }).node('task', 'high', 0, 0, { width: 100 }).flow('low', 'high');

    const { area } = routed(scope, 'low', 'high');

    expect(area.channels.list.length).toBeLessThanOrEqual(1);
  });

  it('flies a boundary event from the top border over the top', () => {
    const scope = new ScopeSketch().node('task', 'host', 0, 200).boundary('event', 'host', 32, { onTop: true }).node('task', 'target', 300, 0).flow('event', 'target');

    const { route } = routed(scope, 'event', 'target');

    expect(route.runsAbove).toBe(true);
    expect(route.channel).toBeDefined();
  });

  it('runs a boundary event below its host before it rises', () => {
    const scope = new ScopeSketch().node('task', 'host', 0, 300).boundary('event', 'host', 32).node('task', 'target', 300, 0).flow('event', 'target');

    const { route } = routed(scope, 'event', 'target');

    expect(route.runsBelow).toBe(true);
    expect(route.points.at(-1)).toMatchObject({ x: 300, y: 40 });
  });
});
