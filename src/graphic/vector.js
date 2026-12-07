import Point from './point.js';
import Matrix from './matrix.js';
import { createClass, extendClass } from '../core/class.js';

const Vector = createClass('Vector', {
  base: Point,
  constructor(x, y) {
    this.callBase(x, y);
  },
  square() {
    return this.x * this.x + this.y * this.y;
  },
  length() {
    return Math.sqrt(this.square());
  },
  add(q) {
    return new Vector(this.x + q.x, this.y + q.y);
  },
  minus(q) {
    return new Vector(this.x - q.x, this.y - q.y);
  },
  dot(q) {
    return this.x * q.x + this.y * q.y;
  },
  project(q) {
    return q.multipy(this.dot(q) / q.square());
  },
  normalize(length) {
    if (length === undefined) {
      length = 1;
    }
    return this.multipy(length / this.length());
  },
  multipy(scale) {
    return new Vector(this.x * scale, this.y * scale);
  },
  rotate(angle, unit) {
    if (unit == 'rad') {
      angle = (angle / Math.PI) * 180;
    }
    const p = new Matrix().rotate(angle).transformPoint(this);
    return new Vector(p.x, p.y);
  },
  vertical() {
    return new Vector(this.y, -this.x);
  },
  reverse() {
    return this.multipy(-1);
  },
  getAngle() {
    const length = this.length();
    if (length === 0) return 0;
    const rad = Math.acos(this.x / length);
    const sign = this.y > 0 ? 1 : -1;
    return (sign * 180 * rad) / Math.PI;
  },
});
Vector.fromPoints = function (p1, p2) {
  return new Vector(p2.x - p1.x, p2.y - p1.y);
};
Vector.fromPolar = function (...args) {
  const p = Point.fromPolar(...args);
  return new Vector(p.x, p.y);
};
extendClass(Point, {
  asVector() {
    return new Vector(this.x, this.y);
  },
});
export default Vector;
