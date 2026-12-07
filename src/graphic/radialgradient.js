import Gradient from './gradient.js';
import { createClass } from '../core/class.js';

export default createClass('RadialGradientBrush', {
  base: Gradient,

  constructor(paper) {
    this.callBase('radialGradient', paper);
    this.setCenter(0.5, 0.5);
    this.setFocal(0.5, 0.5);
    this.setRadius(0.5);
  },

  setCenter(cx, cy) {
    this.node.setAttribute('cx', cx);
    this.node.setAttribute('cy', cy);
    return this;
  },

  getCenter() {
    return {
      x: +this.node.getAttribute('cx'),
      y: +this.node.getAttribute('cy'),
    };
  },

  setFocal(fx, fy) {
    this.node.setAttribute('fx', fx);
    this.node.setAttribute('fy', fy);
    return this;
  },

  getFocal() {
    return {
      x: +this.node.getAttribute('fx'),
      y: +this.node.getAttribute('fy'),
    };
  },

  setRadius(r) {
    this.node.setAttribute('r', r);
    return this;
  },

  getRadius() {
    return +this.node.getAttribute('r');
  },
});
