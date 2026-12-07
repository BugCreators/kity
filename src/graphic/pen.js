import Color from './color.js';
import { createClass } from '../core/class.js';

export default createClass('Pen', {
  constructor(brush, width) {
    this.brush = brush;
    this.width = width || 1;
    this.linecap = null;
    this.linejoin = null;
    this.dashArray = null;
    this.opacity = 1;
  },

  getBrush() {
    return this.brush;
  },

  setBrush(brush) {
    this.brush = brush;
    return this;
  },

  setColor(color) {
    return this.setBrush(color);
  },

  getColor() {
    return this.brush instanceof Color ? this.brush : null;
  },

  getWidth() {
    return this.width;
  },

  setWidth(width) {
    this.width = width;

    return this;
  },

  getOpacity() {
    return this.opacity;
  },

  setOpacity(opacity) {
    this.opacity = opacity;
  },

  getLineCap() {
    return this.linecap;
  },

  setLineCap(linecap) {
    this.linecap = linecap;

    return this;
  },

  getLineJoin() {
    return this.linejoin;
  },

  setLineJoin(linejoin) {
    this.linejoin = linejoin;

    return this;
  },

  getDashArray() {
    return this.dashArray;
  },

  setDashArray(dashArray) {
    this.dashArray = dashArray;

    return this;
  },

  stroke(shape) {
    const node = shape.node;
    node.setAttribute('stroke', this.brush.toString());
    node.setAttribute('stroke-width', this.getWidth());
    if (this.getOpacity() < 1) {
      node.setAttribute('stroke-opacity', this.getOpacity());
    }
    if (this.getLineCap()) {
      node.setAttribute('stroke-linecap', this.getLineCap());
    }
    if (this.getLineJoin()) {
      node.setAttribute('stroke-linejoin', this.getLineJoin());
    }
    if (this.getDashArray()) {
      node.setAttribute('stroke-dasharray', this.getDashArray());
    }
  },
});
