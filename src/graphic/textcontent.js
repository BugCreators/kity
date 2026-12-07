import Shape from './shape.js';
import { createClass } from '../core/class.js';

export default createClass('TextContent', {
  base: Shape,

  constructor(nodeType) {
    // call shape constructor
    this.callBase(nodeType);
    this.shapeNode = this.shapeNode || this.node;
    this.shapeNode.setAttribute('text-rendering', 'geometricPrecision');
  },

  clearContent() {
    while (this.shapeNode.firstChild) {
      this.shapeNode.removeChild(this.shapeNode.firstChild);
    }
    return this;
  },

  setContent(content) {
    this.shapeNode.textContent = content;
    return this;
  },

  getContent() {
    return this.shapeNode.textContent;
  },

  appendContent(content) {
    this.shapeNode.textContent += content;
    return this;
  },

  setSize(value) {
    return this.setFontSize(value);
  },

  setFontSize(value) {
    return this.setFont({
      size: value,
    });
  },

  setFontFamily(value) {
    return this.setFont({
      family: value,
    });
  },

  setFontBold(bold) {
    return this.setFont({
      weight: bold ? 'bold' : 'normal',
    });
  },

  setFontItalic(italic) {
    return this.setFont({
      style: italic ? 'italic' : 'normal',
    });
  },

  setFont(font) {
    const node = this.node;
    ['family', 'size', 'weight', 'style'].forEach((section) => {
      if (font[section] === null) {
        node.removeAttribute('font-' + section);
      } else if (font[section]) {
        node.setAttribute('font-' + section, font[section]);
      }
    });
    return this;
  },

  getExtentOfChar(index) {
    return this.node.getExtentOfChar(index);
  },

  getRotationOfChar(index) {
    return this.node.getRotationOfChar(index);
  },

  getCharNumAtPosition(x, y) {
    return this.node.getCharNumAtPosition(this.node.viewportElement.createSVGPoint(x, y));
  },
});
