import Point from './point.js';
import { createClass } from '../core/class.js';
import Path from './path.js';

export default createClass('Ellipse', {
  base: Path,

  constructor(rx, ry, cx, cy) {
    this.callBase();
    this.rx = rx || 0;
    this.ry = ry || 0;
    this.cx = cx || 0;
    this.cy = cy || 0;
    this.update();
  },

  update() {
    const rx = this.rx,
      ry = this.ry,
      x1 = this.cx + rx,
      x2 = this.cx - rx,
      y = this.cy;
    const drawer = this.getDrawer();
    drawer.clear();
    drawer.moveTo(x1, y);
    drawer.arcTo(rx, ry, 0, 1, 1, x2, y);
    drawer.arcTo(rx, ry, 0, 1, 1, x1, y);
    return this;
  },

  getRadius() {
    return {
      x: this.rx,
      y: this.ry,
    };
  },

  getRadiusX() {
    return this.rx;
  },

  getRadiusY() {
    return this.ry;
  },

  getCenter() {
    return new Point(this.cx, this.cy);
  },

  getCenterX() {
    return this.cx;
  },

  getCenterY() {
    return this.cy;
  },

  setRadius(rx, ry) {
    this.rx = rx;
    this.ry = ry;
    return this.update();
  },

  setRadiusX(rx) {
    this.rx = rx;
    return this.update();
  },

  setRadiusY(ry) {
    this.ry = ry;
    return this.update();
  },

  setCenter(cx, cy) {
    if (arguments.length == 1) {
      const p = Point.parse(arguments[0]);
      cx = p.x;
      cy = p.y;
    }
    this.cx = cx;
    this.cy = cy;
    return this.update();
  },

  setCenterX(cx) {
    this.cx = cx;
    return this.update();
  },

  setCenterY(cy) {
    this.cy = cy;
    return this.update();
  },
});
