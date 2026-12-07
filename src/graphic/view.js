import ShapeContainer from './shapecontainer.js';
import ViewBox from './viewbox.js';
import { createClass } from '../core/class.js';
import Shape from './shape.js';

export default createClass('View', {
  mixins: [ShapeContainer, ViewBox],

  base: Shape,

  constructor: function () {
    this.callBase('view');
  },
});
