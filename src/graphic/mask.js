import { createClass, extendClass } from '../core/class.js';
import Shape from './shape.js';
import ShapeContainer from './shapecontainer.js';
/**
 * 蒙板
 */

const Mask = createClass('Mask', {
  base: Shape,
  mixins: [ShapeContainer],

  constructor() {
    this.callBase('mask');
  },

  mask(shape) {
    shape.getNode().setAttribute('mask', 'url(#' + this.getId() + ')');
    return this;
  },
});

extendClass(Shape, {
  maskWith(mask) {
    mask.mask(this);
    return this;
  },
});

export default Mask;
