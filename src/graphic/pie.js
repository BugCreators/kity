import { createClass } from '../core/class.js';
import Sweep from './sweep.js';
export default createClass({
  base: Sweep,
  constructor(radius, angle, angleOffset) {
    this.callBase([0, radius], angle, angleOffset);
  },
  getRadius() {
    return this.getSectionArray()[1];
  },
  setRadius(radius) {
    this.setSectionArray([0, radius]);
  },
});
