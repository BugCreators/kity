import Point from './point.js';
import { createClass } from '../core/class.js';
import Path from './path.js';
/**
 * @see http://www.jdawiseman.com/papers/easymath/surds_star_inner_radius.html
 */
const defaultRatioForStar = {
  3: 0.2, // yy
  5: 0.38196601125,
  6: 0.57735026919,
  8: 0.541196100146,
  10: 0.726542528005,
  12: 0.707106781187,
};

export default createClass('Star', {
  base: Path,
  constructor(vertex, radius, shrink, offset, angleOffset) {
    this.callBase();
    this.vertex = vertex || 3;
    this.radius = radius || 0;
    this.shrink = shrink;
    this.offset = offset || new Point(0, 0);
    this.angleOffset = angleOffset || 0;
    this.draw();
  },
  getVertex() {
    return this.vertex;
  },
  setVertex(value) {
    this.vertex = value;
    return this.draw();
  },
  getRadius() {
    return this.radius;
  },
  setRadius(value) {
    this.radius = value;
    return this.draw();
  },
  getShrink() {
    return this.shrink;
  },
  setShrink(value) {
    this.shrink = value;
    return this.draw();
  },
  getOffset() {
    return this.offset;
  },
  setOffset(value) {
    this.offset = value;
    return this.draw();
  },
  getAngleOffset() {
    return this.angleOffset;
  },
  setAngleOffset(value) {
    this.angleOffset = value;
    return this.draw();
  },
  draw() {
    const innerRadius = this.radius;
    const outerRadius = this.radius * (this.shrink || defaultRatioForStar[this.vertex] || 0.5);
    const vertex = this.vertex;
    const offset = this.offset;
    const angleStart = 90;
    const angleStep = 180 / vertex;
    const angleOffset = this.angleOffset;
    const drawer = this.getDrawer();
    let i;
    let angle;

    drawer.clear();
    drawer.moveTo(Point.fromPolar(outerRadius, angleStart));

    for (i = 1; i <= vertex * 2; i++) {
      angle = angleStart + angleStep * i;
      // 绘制内点
      if (i % 2) {
        drawer.lineTo(Point.fromPolar(innerRadius, angle + angleOffset).offset(offset));
      }
      // 绘制外点
      else {
        drawer.lineTo(Point.fromPolar(outerRadius, angle));
      }
    }

    drawer.close();
  },
});
