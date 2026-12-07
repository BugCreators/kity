import Resource from './resource.js';
import ShapeContainer from './shapecontainer.js';
import { createClass } from '../core/class.js';

export default createClass('PatternBrush', {
  base: Resource,
  mixins: [ShapeContainer],

  constructor(paper) {
    this.callBase('pattern', paper);
    this.node.setAttribute('patternUnits', 'userSpaceOnUse');
  },
  setX(x) {
    this.x = x;
    this.node.setAttribute('x', x);
    return this;
  },
  setY(y) {
    this.y = y;
    this.node.setAttribute('y', y);
    return this;
  },
  setWidth(width) {
    this.width = width;
    this.node.setAttribute('width', width);
    return this;
  },
  setHeight(height) {
    this.height = height;
    this.node.setAttribute('height', height);
    return this;
  },
  getWidth() {
    return this.width;
  },
  getHeight() {
    return this.height;
  },
});
