import Svg from './svg.js';
import { createClass, extendClass } from '../core/class.js';
import Shape from './shape.js';
/*
 * USE 功能
 */

var Use = createClass('Use', {
  base: Shape,

  constructor: function (shape) {
    this.callBase('use');

    this.ref(shape);
  },

  ref: function (shape) {
    if (!shape) {
      this.node.removeAttributeNS(Svg.xlink, 'xlink:href');
      return this;
    }

    var shapeId = shape.getId();

    if (shapeId) {
      this.node.setAttributeNS(Svg.xlink, 'xlink:href', '#' + shapeId);
    }

    // by techird
    // 作为 Use 的图形，如果没有 fill 和 stroke，移除默认的 'none' 值，用于 Use 覆盖
    if (shape.node.getAttribute('fill') === 'none') {
      shape.node.removeAttribute('fill');
    }
    if (shape.node.getAttribute('stroke') === 'none') {
      shape.node.removeAttribute('stroke');
    }
    return this;
  },
});

extendClass(Shape, {
  // fast-use
  use: function () {
    return new Use(this);
  },
});

export default Use;
