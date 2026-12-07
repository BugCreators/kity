import Effect from './effect.js';
import Utils from '../../core/utils.js';
import { createClass } from '../../core/class.js';
/**
 * 偏移效果封装
 */

export default createClass('OffsetEffect', {
  base: Effect,

  constructor: function (dx, dy, input) {
    this.callBase(Effect.NAME_OFFSET);

    this.set('dx', Utils.getValue(dx, 0));
    this.set('dy', Utils.getValue(dy, 0));

    this.set('in', Utils.getValue(input, Effect.INPUT_SOURCE_GRAPHIC));
  },
});
