import svg from '../graphic/svg.js';
import { createClass, extendClass } from '../core/class.js';
import EffectContainer from './effectcontainer.js';
import Shape from '../graphic/shape.js';
/**
 * Filter 基类
 */

const Filter = createClass('Filter', {
  mixins: [EffectContainer],

  constructor(x, y, width, height) {
    this.node = svg.createNode('filter');

    if (x !== undefined) {
      this.set('x', x);
    }
    if (y !== undefined) {
      this.set('y', y);
    }
    if (width !== undefined) {
      this.set('width', width);
    }
    if (height !== undefined) {
      this.set('height', height);
    }
  },

  getId() {
    return this.id;
  },

  setId(id) {
    this.node.id = id;

    return this;
  },

  set(key, value) {
    this.node.setAttribute(key, value);

    return this;
  },

  get(key) {
    return this.node.getAttribute(key);
  },

  getNode() {
    return this.node;
  },
});

extendClass(Shape, {
  applyFilter(filter) {
    const filterId = filter.get('id');

    if (filterId) {
      this.node.setAttribute('filter', 'url(#' + filterId + ')');
    }
    return this;
  },
});

export default Filter;
