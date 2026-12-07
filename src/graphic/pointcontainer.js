import { createClass } from '../core/class.js';
import Container from './container.js';
/**
 * 点集合容器
 */

export default createClass('PointContainer', {
  base: Container,

  constructor() {
    this.callBase();
  },

  addPoint(...args) {
    return this.addItem(...args);
  },

  prependPoint(...args) {
    return this.prependItem(...args);
  },

  appendPoint(...args) {
    return this.appendItem(...args);
  },

  removePoint(...args) {
    return this.removeItem(...args);
  },

  addPoints(...args) {
    return this.addItems(...args);
  },

  setPoints(...args) {
    return this.setItems(...args);
  },

  getPoint(...args) {
    return this.getItem(...args);
  },

  getPoints(...args) {
    return this.getItems(...args);
  },

  getFirstPoint(...args) {
    return this.getFirstItem(...args);
  },

  getLastPoint(...args) {
    return this.getLastItem(...args);
  },
});
