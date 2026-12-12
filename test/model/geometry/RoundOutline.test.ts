import { describe, expect, it } from 'vitest';
import { Box } from '../../../src/model/geometry/Box.js';
import { Point } from '../../../src/model/geometry/Point.js';
import { RoundOutline } from '../../../src/model/geometry/RoundOutline.js';

describe('RoundOutline', () => {
  const circle = RoundOutline.circle(new Box(0, 0, 36, 36));
  const diamond = RoundOutline.diamond(new Box(0, 0, 50, 50));

  it('measures how far a point lies outside the circle or the diamond', () => {
    expect(circle.gapTo(new Point(36, 18))).toBe(0);
    expect(circle.gapTo(new Point(36, 6))).toBeCloseTo(Math.hypot(18, 12) - 18);
    expect(diamond.gapTo(new Point(0, 25))).toBe(0);
    expect(diamond.gapTo(new Point(0, 38))).toBeCloseTo((13 / 25) * (25 / Math.SQRT2));
    expect(diamond.gapTo(new Point(25, 25))).toBeLessThan(0);
  });

  it('calls an end that stops more than 3 px short of the outline a miss', () => {
    expect(circle.misses(new Point(36, 6))).toBe(true);
    expect(circle.misses(new Point(38, 18))).toBe(false);
    expect(diamond.misses(new Point(0, 38))).toBe(true);
    expect(diamond.misses(new Point(25, 25))).toBe(false);
  });

  it('carries a line that stops on the box on along its last leg to the outline', () => {
    const docked = circle.reach(new Point(36, 6), new Point(80, 6));

    expect(docked.y).toBe(6);
    expect(docked.x).toBeCloseTo(18 + Math.sqrt(18 ** 2 - 12 ** 2));
    expect(diamond.reach(new Point(0, 38), new Point(-30, 38)).x).toBeCloseTo(13);
  });

  it('keeps an end on the outline, one heading away, and one whose line misses the shape', () => {
    const onOutline = new Point(36, 18);

    expect(circle.reach(onOutline, new Point(80, 18))).toBe(onOutline);
    expect(circle.reach(new Point(36, 6), new Point(30, 6))).toEqual(new Point(36, 6));
    expect(circle.reach(new Point(36, 0), new Point(80, 0))).toEqual(new Point(36, 0));
    expect(circle.reach(new Point(36, 6), new Point(36, 6))).toEqual(new Point(36, 6));
  });
});
