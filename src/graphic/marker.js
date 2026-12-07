import Point from './point.js';
import { createClass, extendClass } from '../core/class.js';
import Resource from './resource.js';
import ShapeContainer from './shapecontainer.js';
import ViewBox from './viewbox.js';
import Path from './path.js';

const Marker = createClass('Marker', {
  base: Resource,
  mixins: [ShapeContainer, ViewBox],

  constructor() {
    this.callBase('marker');
    this.setOrient('auto');
  },

  setRef(x, y) {
    if (arguments.length === 1) {
      y = x.y;
      x = x.x;
    }
    this.node.setAttribute('refX', x);
    this.node.setAttribute('refY', y);
    return this;
  },

  getRef() {
    return new Point(+this.node.getAttribute('refX'), +this.node.getAttribute('refY'));
  },

  setWidth(width) {
    this.node.setAttribute('markerWidth', (this.width = width));
    return this;
  },

  setOrient(orient) {
    this.node.setAttribute('orient', (this.orient = orient));
    return this;
  },

  getOrient() {
    return this.orient;
  },

  getWidth() {
    return +this.width;
  },

  setHeight(height) {
    this.node.setAttribute('markerHeight', (this.height = height));
    return this;
  },

  getHeight() {
    return +this.height;
  },
});

extendClass(Path, {
  setMarker(marker, pos) {
    pos = pos || 'end';
    if (!marker) {
      this.node.removeAttribute('marker-' + pos);
    } else {
      this.node.setAttribute('marker-' + pos, marker.toString());
    }
    return this;
  },
});

export default Marker;
