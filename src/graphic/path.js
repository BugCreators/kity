import { createClass } from '../core/class.js';
import Shape from './shape.js';
import svg from './svg.js';
import g from './geometry.js';

const PathDrawer = createClass('PathDrawer', {
  constructor(path) {
    this.segment = [];
    this.path = path;
    this.__clear = false;
  },
  getPath() {
    return this.path;
  },
  redraw() {
    this._transation = this._transation || [];
    return this.clear();
  },
  done() {
    const transation = this._transation;
    this._transation = null;
    this.push(transation);
    return this;
  },
  clear() {
    if (this._transation) {
      this._transation = [];
    } else {
      this.path.setPathData('M 0 0');
    }
    this._clear = true;
    return this;
  },
  push(...segment) {
    let originData;

    if (this._transation) {
      this._transation.push(segment);
      return this;
    }

    if (this._clear) {
      originData = '';
      this._clear = false;
    } else {
      originData = this.path.getPathData();
    }

    originData = originData || '';
    this.path.setPathData(originData + g.pathToString(segment));
    return this;
  },
  moveTo(...point) {
    return this.push('M', point);
  },
  moveBy(...point) {
    return this.push('m', point);
  },
  lineTo(...point) {
    return this.push('L', point);
  },
  lineBy(...point) {
    return this.push('l', point);
  },
  arcTo(...arc) {
    return this.push('A', arc);
  },
  arcBy(...arc) {
    return this.push('a', arc);
  },
  carcTo(r, ...arc) {
    return this.push('A', [r, r, 0, ...arc]);
  },
  carcBy(r, ...arc) {
    return this.push('a', [r, r, 0, ...arc]);
  },
  bezierTo(...points) {
    return this.push('C', points);
  },
  bezierBy(...points) {
    return this.push('c', points);
  },
  close() {
    return this.push('z');
  },
});

export default createClass('Path', {
  base: Shape,
  constructor(data) {
    this.callBase('path');
    if (data) {
      this.setPathData(data);
    }
    this.node.setAttribute('fill', svg.defaults.fill);
    this.node.setAttribute('stroke', svg.defaults.stroke);
  },
  setPathData(data) {
    data = data || 'M0,0';

    this.pathdata = g.pathToString(data);

    this.node.setAttribute('d', this.pathdata);

    this.trigger('shapeupdate', {
      type: 'pathdata',
    });

    return this;
  },
  getPathData() {
    return this.pathdata || '';
  },
  getDrawer() {
    return new PathDrawer(this);
  },
  isClosed() {
    const data = this.getPathData();
    return !!~data.indexOf('z') || !!~data.indexOf('Z');
  },
});
