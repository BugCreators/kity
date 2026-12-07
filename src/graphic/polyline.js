import { createClass } from '../core/class.js';
import Poly from './poly.js';

export default createClass('Polyline', {
  base: Poly,

  constructor: function (points) {
    this.callBase(points);
  },
});
