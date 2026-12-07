import { createClass } from '../core/class.js';
import Container from '../graphic/container.js';
/*
 * Effect所用的container
 */

export default createClass('EffectContainer', {
  base: Container,

  addEffect(...args) {
    return this.addItem(...args);
  },

  prependEffect(...args) {
    return this.prependItem(...args);
  },

  appendEffect(...args) {
    return this.appendItem(...args);
  },

  removeEffect(...args) {
    return this.removeItem(...args);
  },

  addEffects(...args) {
    return this.addItems(...args);
  },

  setEffects(...args) {
    return this.setItems(...args);
  },

  getEffect(...args) {
    return this.getItem(...args);
  },

  getEffects(...args) {
    return this.getItems(...args);
  },

  getFirstEffect(...args) {
    return this.getFirstItem(...args);
  },

  getLastEffect(...args) {
    return this.getLastItem(...args);
  },

  handleAdd(effectItem, pos) {
    const count = this.getEffects().length,
      nextEffectItem = this.getItem(pos + 1);

    // 最后一个节点， 直接追加
    if (count === pos + 1) {
      this.node.appendChild(effectItem.getNode());
      return;
    }

    this.node.insertBefore(effectItem.getNode(), nextEffectItem.getNode());
  },
});
