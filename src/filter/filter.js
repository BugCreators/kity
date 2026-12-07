import svg from '../graphic/svg.js';
import { createClass, extendClass } from '../core/class.js';
import EffectContainer from './effectcontainer.js';
import Shape from '../graphic/shape.js';
/**
 * Filter 基类
 */

var Filter = createClass('Filter', {
  mixins: [EffectContainer],

  constructor: function (x, y, width, height) {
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

  getId: function () {
    return this.id;
  },

  setId: function (id) {
    this.node.id = id;

    return this;
  },

  set: function (key, value) {
    this.node.setAttribute(key, value);

    return this;
  },

  get: function (key) {
    return this.node.getAttribute(key);
  },

  getNode: function () {
    return this.node;
  },
});

extendClass(Shape, {
  applyFilter: function (filter) {
    var filterId = filter.get('id');

    if (filterId) {
      this.node.setAttribute('filter', 'url(#' + filterId + ')');
    }
    return this;
  },
});

export default Filter;
