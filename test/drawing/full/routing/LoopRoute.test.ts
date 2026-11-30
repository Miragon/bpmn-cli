import { describe, expect, it } from 'vitest';
import { LoopRoute } from '../../../../src/drawing/full/routing/LoopRoute.js';
import { RoutingArea } from '../../../../src/drawing/full/routing/RoutingArea.js';
import { Polyline } from '../../../support/ModelValues.js';
import { ScopeSketch } from '../../../support/ScopeSketch.js';

describe('LoopRoute', () => {
  function routed(scope: ScopeSketch, from: string, to: string) {
    const area = new RoutingArea(scope.layout());
    return { route: new LoopRoute(area, scope.edge(from, to)).route(), area };
  }

  it('prefers the channel below', () => {
    const scope = new ScopeSketch().node('task', 'a', 0, 0).node('task', 'b', 300, 0).flow('b', 'a', { back: true });

    const { route } = routed(scope, 'b', 'a');

    expect(route.channel?.y).toBe(110);
    expect(route.channel?.list).toBeDefined();
  });

  it('takes the channel of a flow from a task back to itself, so the scope grows around it', () => {
    const scope = new ScopeSketch().node('task', 'a', 0, 0).flow('a', 'a', { back: true });

    const { route, area } = routed(scope, 'a', 'a');

    expect(route.channel).toMatchObject({ list: area.channels, y: 120 });
  });

  it('routes the flow of a boundary event back to its host like any loop, ending on the host', () => {
    const scope = new ScopeSketch().node('task', 'host', 0, 0).boundary('b', 'host', 70).flow('b', 'host', { back: true });
    const host = scope.at('host');

    const { points } = routed(scope, 'b', 'host').route;

    expect(points.at(-1)!.y).toBe(host.box.bottom);
  });

  it('goes over the top when a shape blocks every way below', () => {
    const scope = new ScopeSketch().node('task', 'a', 0, 0).node('task', 'b', 300, 0).node('task', 'below_the_lane', -100, 100, { width: 600, height: 300 }).flow('b', 'a', { back: true });
    const layout = scope.layout();
    layout.laneBands = [{ nodes: new Set([scope.at('a'), scope.at('b')]), top: 0, bottom: 95 }];
    const area = new RoutingArea(layout);

    const route = new LoopRoute(area, scope.edge('b', 'a')).route();

    expect(route.channel?.list).toBe(area.topChannels);
    expect(route.points.some((point) => point.y < 0)).toBe(true);
  });

  it('enters a gateway at its left vertex when its bottom is taken', () => {
    const scope = new ScopeSketch().node('gateway', 'join', 0, 0).node('task', 'b', 300, 0).flow('b', 'join', { back: true });
    const area = new RoutingArea(scope.layout());
    area.usedBottom.take(scope.at('join'), 25, true);
    area.usedTop.take(scope.at('join'), 25, true);

    const { points } = new LoopRoute(area, scope.edge('b', 'join')).route();

    expect(points.at(-1)).toMatchObject({ x: 0, y: 25 });
  });

  it('leaves a gateway through a tip, also when its bottom tip is taken', () => {
    const scope = new ScopeSketch().node('task', 'a', 0, 0).node('gateway', 'split', 300, 15).flow('split', 'a', { back: true });
    const area = new RoutingArea(scope.layout());
    area.usedBottom.take(scope.at('split'), 325, true);

    const [start] = new LoopRoute(area, scope.edge('split', 'a')).route().points;

    expect(start!.x).toBe(scope.at('split').box.center.x);
    expect([scope.at('split').box.y, scope.at('split').box.bottom]).toContain(start!.y);
  });

  it('runs a loop into a target far below straight down', () => {
    const scope = new ScopeSketch().node('task', 'a', 300, 0).node('task', 'b', 0, 400).node('task', 'below_the_lane', -100, 500, { width: 600, height: 300 }).flow('a', 'b', { back: true });
    const layout = scope.layout();
    layout.laneBands = [{ nodes: new Set([scope.at('a'), scope.at('b')]), top: 0, bottom: 490 }];

    const route = new LoopRoute(new RoutingArea(layout), scope.edge('a', 'b')).route();

    expect(route.channel).toBeUndefined();
    expect(new Polyline(route.points).isOrthogonal()).toBe(true);
  });

  it('keeps inside a shared lane band', () => {
    const scope = new ScopeSketch().node('task', 'a', 0, 0).node('task', 'b', 300, 0).node('task', 'other', 150, 300).flow('b', 'a', { back: true });
    const layout = scope.layout();
    layout.laneBands = [{ nodes: new Set([scope.at('a'), scope.at('b')]), top: 0, bottom: 200 }];

    const route = new LoopRoute(new RoutingArea(layout), scope.edge('b', 'a')).route();

    expect(route.channel?.y).toBe(110);
  });
});
