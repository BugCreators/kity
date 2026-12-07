import Effect from './effect.js';
import Utils from '../../core/utils.js';
import { createClass } from '../../core/class.js';
/**
 * 高斯模糊效果封装
 */

export default createClass('GaussianblurEffect', {
  base: Effect,

  constructor: function (stdDeviation, input) {
    this.callBase(Effect.NAME_GAUSSIAN_BLUR);

    this.set('stdDeviation', Utils.getValue(stdDeviation, 1));

    this.set('in', Utils.getValue(input, Effect.INPUT_SOURCE_GRAPHIC));
  },
});
