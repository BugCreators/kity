import TextContent from './textcontent.js';
import ShapeContainer from './shapecontainer.js';
import svg from './svg.js';
import utils from '../core/utils.js';
import { createClass } from '../core/class.js';

const offsetHash = {};

function getTextBoundOffset(text) {
  const font = text._cachedFontHash;

  if (offsetHash[font]) {
    return offsetHash[font];
  }

  const textContent = text.getContent();
  text.setContent('百度Fex');

  const bbox = text.getBoundaryBox(),
    y = text.getY();

  if (!bbox.height)
    return {
      top: 0,
      bottom: 0,
      middle: 0,
    };

  const topOffset = y - bbox.y + +text.node.getAttribute('dy'),
    bottomOffset = topOffset - bbox.height;

  text.setContent(textContent);

  return (offsetHash[font] = {
    top: topOffset,
    bottom: bottomOffset,
    middle: (topOffset + bottomOffset) / 2,
  });
}

export default createClass('Text', {
  base: TextContent,

  mixins: [ShapeContainer],

  constructor(content) {
    this.callBase('text');
    if (content !== undefined) {
      this.setContent(content);
    }
    this._buildFontHash();
  },

  fixPosition() {
    if (!this.__fixedPosition) {
      this.setVerticalAlign(this.getVerticalAlign());
    }
  },

  _buildFontHash() {
    const style = window.getComputedStyle(this.node);

    this._cachedFontHash = [
      style.fontFamily,
      style.fontSize,
      style.fontStretch,
      style.fontStyle,
      style.fontVariant,
      style.fontWeight,
    ].join('-');
  },

  _fontChanged(font) {
    const last = this._lastFont;
    const current = utils.extend({}, last, font);

    if (!last) {
      this._lastFont = font;
      return true;
    }

    const changed =
      last.family != current.family ||
      last.size != current.size ||
      last.style != current.style ||
      last.weight != current.weight;

    this._lastFont = current;

    return changed;
  },

  setX(x) {
    this.node.setAttribute('x', x);
    return this;
  },
  setPosition(x, y) {
    return this.setX(x).setY(y);
  },
  setY(y) {
    this.node.setAttribute('y', y);
    return this;
  },
  getX() {
    return +this.node.getAttribute('x') || 0;
  },

  getY() {
    return +this.node.getAttribute('y') || 0;
  },

  setFont(font) {
    this.callBase(font);
    if (this._fontChanged(font)) {
      this._buildFontHash();
      this.setVerticalAlign(this.getVerticalAlign());
    }
    return this;
  },

  setTextAnchor(anchor) {
    this.node.setAttribute('text-anchor', anchor);
    return this;
  },

  getTextAnchor() {
    return this.node.getAttribute('text-anchor') || 'start';
  },

  // top/bottom/middle/baseline
  setVerticalAlign(align) {
    this.whenPaperReady(function () {
      let dy;
      switch (align) {
        case 'top':
          dy = getTextBoundOffset(this).top;
          break;
        case 'bottom':
          dy = getTextBoundOffset(this).bottom;
          break;
        case 'middle':
          dy = getTextBoundOffset(this).middle;
          break;
        default:
          dy = 0;
      }
      if (dy) this.__fixedPosition = true;
      this.node.setAttribute('dy', dy);
    });
    this.verticalAlign = align;
    return this;
  },

  getVerticalAlign() {
    return this.verticalAlign || 'baseline';
  },

  setStartOffset(offset) {
    // only for text path
    if (this.shapeNode != this.node) {
      this.shapeNode.setAttribute('startOffset', offset * 100 + '%');
    }
  },

  addSpan(span) {
    this.addShape(span);
    return this;
  },

  setPath(path) {
    let textpath = this.shapeNode;
    if (this.shapeNode == this.node) {
      // 当前还不是 textpath
      textpath = this.shapeNode = svg.createNode('textPath');
      while (this.node.firstChild) {
        this.shapeNode.appendChild(this.node.firstChild);
      }
      this.node.appendChild(textpath);
    }
    textpath.setAttributeNS(svg.xlink, 'xlink:href', '#' + path.node.id);
    this.setTextAnchor(this.getTextAnchor());
    return this;
  },
});
