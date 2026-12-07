import ShapeContainer from './shapecontainer.js';
import { createClass } from '../core/class.js';
import Shape from './shape.js';

export default createClass('HyperLink', {
  mixins: [ShapeContainer],
  base: Shape,

  constructor(url) {
    this.callBase('a');
    this.setHref(url);
  },

  setHref(href) {
    this.node.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', href);
    return this;
  },

  getHref() {
    return this.node.getAttributeNS('xlink:href');
  },

  setTarget(target) {
    this.node.setAttribute('target', target);
    return this;
  },

  getTarget() {
    return this.node.getAttribute('target');
  },
});
