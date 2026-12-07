import { createClass } from '../core/class.js';

// polyfill for ie
const ClassList = createClass('ClassList', {
  constructor(node) {
    this._node = node;
    this._list = node.className.toString().split(' ');
  },
  _update() {
    this._node.className = this._list.join(' ');
  },
  add(name) {
    this._list.push(name);
    this._update();
  },
  remove(name) {
    const index = this._list.indexOf(name);
    if (~index) {
      this._list.splice(index, 1);
    }
    this._update();
  },
  contains(name) {
    return !!~this._list.indexOf(name);
  },
});

function getClassList(node) {
  if (!node.classList) {
    node.classList = new ClassList(node);
  }
  return node.classList;
}
export default createClass('Styled', {
  addClass(name) {
    getClassList(this.node).add(name);
    return this;
  },
  removeClass(name) {
    getClassList(this.node).remove(name);
    return this;
  },
  hasClass(name) {
    return getClassList(this.node).contains(name);
  },
  setStyle(styles) {
    if (arguments.length == 2) {
      this.node.style[arguments[0]] = arguments[1];
      return this;
    }
    for (const name in styles) {
      if (styles.hasOwnProperty(name)) {
        this.node.style[name] = styles[name];
      }
    }
    return this;
  },
});
