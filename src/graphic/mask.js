import { createClass, extendClass } from '../core/class.js';
import Shape from './shape.js';
import ShapeContainer from './shapecontainer.js';
/**
 * 蒙板
 */

var Mask = createClass('Mask', {
  base: Shape,
  mixins: [ShapeContainer],

  constructor: function () {
    this.callBase('mask');
  },

  mask: function (shape) {
    shape.getNode().setAttribute('mask', 'url(#' + this.getId() + ')');
    return this;
  },
});

extendClass(Shape, {
  maskWith: function (mask) {
    mask.mask(this);
    return this;
  },
});

export default Mask;
