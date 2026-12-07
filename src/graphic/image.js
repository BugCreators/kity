import { createClass } from '../core/class.js';
import Shape from './shape.js';

export default createClass('Image', {
  base: Shape,

  constructor(url, width, height, x, y) {
    this.callBase('image');
    this.url = url;
    this.width = width || 0;
    this.height = height || 0;
    this.x = x || 0;
    this.y = y || 0;

    this.update();
  },

  update() {
    this.node.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', this.url);
    this.node.setAttribute('x', this.x);
    this.node.setAttribute('y', this.y);
    this.node.setAttribute('width', this.width);
    this.node.setAttribute('height', this.height);

    return this;
  },

  setUrl(url) {
    this.url = url === '' ? null : url;

    return this.update();
  },

  getUrl() {
    return this.url;
  },

  setWidth(width) {
    this.width = width;

    return this.update();
  },

  getWidth() {
    return this.width;
  },

  setHeight(height) {
    this.height = height;

    return this.update();
  },

  getHeight() {
    return this.height;
  },

  setX(x) {
    this.x = x;

    return this.update();
  },

  getX() {
    return this.x;
  },

  setY(y) {
    this.y = y;

    return this.update();
  },

  getY() {
    return this.y;
  },
});
