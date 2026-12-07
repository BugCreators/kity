import GaussianblurEffect from './effect/gaussianblureffect.js';
import { createClass } from '../core/class.js';
import Filter from './filter.js';
/*
 * 高斯模糊滤镜
 */

export default createClass('GaussianblurFilter', {
  base: Filter,

  constructor: function (stdDeviation) {
    this.callBase();

    this.addEffect(new GaussianblurEffect(stdDeviation));
  },
});
