import { createClass } from '../core/class.js';
import Sweep from './sweep.js';
export default createClass({
  base: Sweep,
  constructor(innerRadius, outerRadius) {
    this.callBase([innerRadius, outerRadius], 360, 0);
  },
  getInnerRadius() {
    return this.getSectionArray()[0];
  },
  getOuterRadius() {
    return this.getSectionArray()[1];
  },
  setInnerRadius(value) {
    this.setSectionArray([value, this.getOuterRadius()]);
  },
  setOuterRadius(value) {
    this.setSectionArray([this.getInnerRadius(), value]);
  },
});
