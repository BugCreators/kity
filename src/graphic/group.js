import ShapeContainer from './shapecontainer.js';
import { createClass } from '../core/class.js';
import Shape from './shape.js';

export default createClass('Group', {
  mixins: [ShapeContainer],
  base: Shape,

  constructor: function Group() {
    this.callBase('g');
  },
});
