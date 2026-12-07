import { createClass } from '../core/class.js';
import Point from './point.js';
/*
 * 图形上的点抽象
 */

export default createClass('ShapePoint', {
  base: Point,

  constructor(px, py) {
    this.callBase(px, py);
  },

  setX(x) {
    return this.setPoint(x, this.y);
  },

  setY(y) {
    return this.setPoint(this.x, y);
  },

  setPoint(x, y) {
    this.x = x;
    this.y = y;

    this.update();

    return this;
  },

  getPoint() {
    return this;
  },

  update() {
    if (this.container && this.container.update) {
      this.container.update();
    }

    return this;
  },
});
