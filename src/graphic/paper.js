import { createClass, extendClass } from '../core/class.js';
import utils from '../core/utils.js';
import svg from './svg.js';
import Container from './container.js';
import ShapeContainer from './shapecontainer.js';
import ViewBox from './viewbox.js';
import EventHandler from './eventhandler.js';
import Styled from './styled.js';
import Matrix from './matrix.js';
import Shape from './shape.js';

const Paper = createClass('Paper', {
  mixins: [ShapeContainer, EventHandler, Styled, ViewBox],

  constructor(container) {
    this.callBase();

    this.node = this.createSVGNode();
    this.node.paper = this;

    this.node.appendChild((this.resourceNode = svg.createNode('defs')));
    this.node.appendChild((this.shapeNode = svg.createNode('g')));

    this.resources = new Container();
    this.setWidth('100%').setHeight('100%');

    if (container) {
      this.renderTo(container);
    }
    this.callMixin();
  },

  renderTo(container) {
    if (utils.isString(container)) {
      container = document.getElementById(container);
    }
    this.container = container;
    container.appendChild(this.node);
  },

  createSVGNode() {
    const node = svg.createNode('svg');
    node.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    node.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
    node.setAttribute('version', '1.1');
    return node;
  },

  getNode() {
    return this.node;
  },

  getContainer() {
    return this.container;
  },

  getWidth() {
    return this.node.clientWidth;
  },

  setWidth(width) {
    this.node.setAttribute('width', width);
    return this;
  },

  getHeight() {
    return this.node.clientHeight;
  },

  setHeight(height) {
    this.node.setAttribute('height', height);
    return this;
  },

  setViewPort(cx, cy, zoom) {
    let viewport;

    if (arguments.length == 1) {
      viewport = arguments[0];
      cx = viewport.center.x;
      cy = viewport.center.y;
      zoom = viewport.zoom;
    }
    zoom = zoom || 1;
    const box = this.getViewBox();

    const matrix = new Matrix();
    const dx = box.x + box.width / 2 - cx,
      dy = box.y + box.height / 2 - cy;
    matrix.translate(-cx, -cy);
    matrix.scale(zoom);
    matrix.translate(cx, cy);
    matrix.translate(dx, dy);
    this.shapeNode.setAttribute('transform', 'matrix(' + matrix + ')');

    this.viewport = {
      center: {
        x: cx,
        y: cy,
      },
      offset: {
        x: dx,
        y: dy,
      },
      zoom,
    };
    return this;
  },

  getViewPort() {
    if (!this.viewport) {
      const box = this.getViewBox();
      return {
        zoom: 1,
        center: {
          x: box.x + box.width / 2,
          y: box.y + box.height / 2,
        },
        offset: {
          x: 0,
          y: 0,
        },
      };
    }
    return this.viewport;
  },

  getViewPortMatrix() {
    return Matrix.parse(this.shapeNode.getAttribute('transform'));
  },

  getViewPortTransform() {
    const m = this.shapeNode.getCTM();
    return new Matrix(m.a, m.b, m.c, m.d, m.e, m.f);
  },

  getTransform() {
    return this.getViewPortTransform().reverse();
  },

  addResource(resource) {
    this.resources.appendItem(resource);

    if (resource.node) {
      this.resourceNode.appendChild(resource.node);
    }

    return this;
  },

  removeResource(resource) {
    if (resource.remove) {
      resource.remove();
    }
    if (resource.node) {
      this.resourceNode.removeChild(resource.node);
    }
    return this;
  },

  getPaper() {
    return this;
  },
});

extendClass(Shape, {
  getPaper() {
    let parent = this.container;
    while (parent && parent instanceof Paper === false) {
      parent = parent.container;
    }
    return parent;
  },
  isAttached() {
    return !!this.getPaper();
  },
  whenPaperReady(fn) {
    const me = this;

    function check() {
      const paper = me.getPaper();
      if (paper && fn) {
        fn.call(me, paper);
      }
      return paper;
    }

    if (!check()) {
      this.on('add treeadd', function listen() {
        if (check()) {
          me.off('add', listen);
          me.off('treeadd', listen);
        }
      });
    }
    return this;
  },
});
export default Paper;
