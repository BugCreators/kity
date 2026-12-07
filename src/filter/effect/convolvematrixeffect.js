import Effect from './effect.js';
import Utils from '../../core/utils.js';
import { createClass } from '../../core/class.js';
/**
 * 像素级别的矩阵卷积运算效果封装
 */

var ConvolveMatrixEffect = createClass('ConvolveMatrixEffect', {
  base: Effect,

  constructor: function (edgeMode, input) {
    this.callBase(Effect.NAME_CONVOLVE_MATRIX);

    this.set('edgeMode', Utils.getValue(edgeMode, ConvolveMatrixEffect.MODE_DUPLICATE));

    this.set('in', Utils.getValue(input, Effect.INPUT_SOURCE_GRAPHIC));
  },
});

Utils.extend(ConvolveMatrixEffect, {
  MODE_DUPLICATE: 'duplicate',
  MODE_WRAP: 'wrap',
  MODE_NONE: 'none',
});

export default ConvolveMatrixEffect;
