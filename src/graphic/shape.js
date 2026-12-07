import svg from './svg.js';
import utils from '../core/utils.js';
import EventHandler from './eventhandler.js';
import Styled from './styled.js';
import Data from './data.js';
import Matrix from './matrix.js';
import Box from './box.js';
import { createClass } from '../core/class.js';

const Shape = createClass('Shape', {
  mixins: [EventHandler, Styled, Data],
  constructor: function Shape(tagName) {
    this.node = svg.createNode(tagName);
    this.node.shape = this;
    this.transform = {
      translate: null,
      rotate: null,
      scale: null,
      matrix: null,
    };
    this.callMixin();
  },
  getId() {
    return this.node.id;
  },
  setId(id) {
    this.node.id = id;
    return this;
  },
  getNode() {
    return this.node;
  },
  getBoundaryBox() {
    let box;
    try {
      box = this.node.getBBox();
    } catch {
      box = {
        x: this.node.clientLeft,
        y: this.node.clientTop,
        width: this.node.clientWidth,
        height: this.node.clientHeight,
      };
    }
    return new Box(box);
  },
  getRenderBox(refer) {
    const box = this.getBoundaryBox();
    const matrix = this.getTransform(refer);
    return matrix.transformBox(box);
  },
  getWidth() {
    return this.getRenderBox().width;
  },
  getHeight() {
    return this.getRenderBox().height;
  },
  getSize() {
    const box = this.getRenderBox();
    delete box.x;
    delete box.y;
    return box;
  },
  setOpacity(value) {
    this.node.setAttribute('opacity', value);
    return this;
  },
  getOpacity() {
    const opacity = this.node.getAttribute('opacity');
    return opacity ? +opacity : 1;
  },
  setVisible(value) {
    if (value) {
      this.node.removeAttribute('display');
    } else {
      this.node.setAttribute('display', 'none');
    }
    return this;
  },
  getVisible() {
    this.node.getAttribute('display');
  },
  hasAncestor(node) {
    let parent = this.container;
    while (parent) {
      if (parent === node) {
        return true;
      }
      parent = parent.container;
    }
    return false;
  },
  getTransform(refer) {
    return Matrix.getCTM(this, refer);
  },
  clearTransform() {
    this.node.removeAttribute('transform');
    this.transform = {
      translate: null,
      rotate: null,
      scale: null,
      matrix: null,
    };
    this.trigger('shapeupdate', {
      type: 'transform',
    });
    return this;
  },
  _applyTransform() {
    const t = this.transform,
      result = [];
    if (t.translate) {
      result.push(['translate(', t.translate, ')']);
    }
    if (t.rotate) {
      result.push(['rotate(', t.rotate, ')']);
    }
    if (t.scale) {
      result.push(['scale(', t.scale, ')']);
    }
    if (t.matrix) {
      result.push(['matrix(', t.matrix, ')']);
    }
    this.node.setAttribute('transform', utils.flatten(result).join(' '));
    return this;
  },
  setMatrix(m) {
    this.transform.matrix = m;
    return this._applyTransform();
  },
  setTranslate(...translation) {
    this.transform.translate = translation[0] === null ? null : translation;
    return this._applyTransform();
  },
  setRotate(...rotation) {
    this.transform.rotate = rotation[0] === null ? null : rotation;
    return this._applyTransform();
  },
  setScale(...scale) {
    this.transform.scale = scale[0] === null ? null : scale;
    return this._applyTransform();
  },
  translate(dx, dy) {
    const m = this.transform.matrix || new Matrix();
    if (dy === undefined) {
      dy = 0;
    }
    this.transform.matrix = m.translate(dx, dy);
    return this._applyTransform();
  },
  rotate(deg) {
    const m = this.transform.matrix || new Matrix();
    this.transform.matrix = m.rotate(deg);
    return this._applyTransform();
  },
  scale(sx, sy) {
    const m = this.transform.matrix || new Matrix();
    if (sy === undefined) {
      sy = sx;
    }
    this.transform.matrix = m.scale(sx, sy);
    return this._applyTransform();
  },
  skew(sx, sy) {
    const m = this.transform.matrix || new Matrix();
    if (sy === undefined) {
      sy = sx;
    }
    this.transform.matrix = m.skew(sx, sy);
    return this._applyTransform();
  },
  stroke(pen, width) {
    if (pen && pen.stroke) {
      pen.stroke(this);
    } else if (pen) {
      // 字符串或重写了 toString 的对象
      this.node.setAttribute('stroke', pen.toString());
      if (width) {
        this.node.setAttribute('stroke-width', width);
      }
    } else if (pen === null) {
      this.node.removeAttribute('stroe');
    }
    return this;
  },
  fill(brush) {
    // 字符串或重写了 toString 的对象
    if (brush) {
      this.node.setAttribute('fill', brush.toString());
    }
    if (brush === null) {
      this.node.removeAttribute('fill');
    }
    return this;
  },
  setAttr(a, v) {
    const me = this;
    if (utils.isObject(a)) {
      utils.each(a, (val, key) => {
        me.setAttr(key, val);
      });
    }
    if (v === undefined || v === null || v === '') {
      this.node.removeAttribute(a);
    } else {
      this.node.setAttribute(a, v);
    }
    return this;
  },
  getAttr(a) {
    return this.node.getAttribute(a);
  },
});

export default Shape;
