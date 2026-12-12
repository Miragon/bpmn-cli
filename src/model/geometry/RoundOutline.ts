import type { Box } from './Box.js';
import { Point } from './Point.js';

type OutlineShape = 'circle' | 'diamond';

// An event is drawn as the circle and a gateway as the diamond inside its box, so a line that ends on the box
// off the centre's row or column stops short of the shape that is drawn.
export class RoundOutline {
  private static readonly STEPS = 40;
  private static readonly TOUCH_GAP = 3;

  private constructor(
    private readonly box: Box,
    private readonly shape: OutlineShape,
  ) {}

  static circle(box: Box): RoundOutline {
    return new RoundOutline(box, 'circle');
  }

  static diamond(box: Box): RoundOutline {
    return new RoundOutline(box, 'diamond');
  }

  gapTo(point: Point): number {
    const { center, width, height } = this.box;
    const dx = Math.abs(point.x - center.x);
    const dy = Math.abs(point.y - center.y);
    if (this.shape === 'circle') {
      return Math.hypot(dx, dy) - width / 2;
    }
    const [halfWidth, halfHeight] = [width / 2, height / 2];
    return (dx / halfWidth + dy / halfHeight - 1) * ((halfWidth * halfHeight) / Math.hypot(halfWidth, halfHeight));
  }

  misses(end: Point): boolean {
    return this.gapTo(end) > RoundOutline.TOUCH_GAP;
  }

  reach(end: Point, from: Point): Point {
    const length = Math.hypot(end.x - from.x, end.y - from.y);
    if (!length || this.gapTo(end) <= 0) {
      return end;
    }
    const [stepX, stepY] = [(end.x - from.x) / length, (end.y - from.y) / length];
    const { center } = this.box;
    const nearest = (center.x - end.x) * stepX + (center.y - end.y) * stepY;
    const along = (distance: number): Point => new Point(end.x + stepX * distance, end.y + stepY * distance);
    if (nearest <= 0 || this.gapTo(along(nearest)) >= 0) {
      return end;
    }
    let [outside, inside] = [0, nearest];
    for (let step = 0; step < RoundOutline.STEPS; step++) {
      const middle = (outside + inside) / 2;
      if (this.gapTo(along(middle)) > 0) {
        outside = middle;
      } else {
        inside = middle;
      }
    }
    return along(inside);
  }
}
