import { createClass } from '../core/class.js';
import Sweep from './sweep.js';
export default createClass({
  base: Sweep,
  constructor: function (radius, angle, angleOffset) {
    this.callBase([0, radius], angle, angleOffset);
  },
  getRadius: function () {
    return this.getSectionArray()[1];
  },
  setRadius: function (radius) {
    this.setSectionArray([0, radius]);
  },
});
