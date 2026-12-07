import Container from './container.js';
import utils from '../core/utils.js';
import { createClass, extendClass } from '../core/class.js';
import Shape from './shape.js';

const ShapeContainer = createClass('ShapeContainer', {
  base: Container,

  isShapeContainer: true,

  /* private */
  handleAdd(shape, index) {
    const parent = this.getShapeNode();
    parent.insertBefore(shape.node, parent.childNodes[index] || null);
    shape.trigger('add', {
      container: this,
    });
    if (shape.notifyTreeModification) {
      shape.notifyTreeModification('treeadd', this);
    }
  },

  /* private */
  handleRemove(shape, _index) {
    const parent = this.getShapeNode();
    parent.removeChild(shape.node);
    shape.trigger('remove', {
      container: this,
    });
    if (shape.notifyTreeModification) {
      shape.notifyTreeModification('treeremove', this);
    }
  },

  /* private */
  notifyTreeModification(type, container) {
    this.eachItem((index, shape) => {
      if (shape.notifyTreeModification) {
        shape.notifyTreeModification(type, container);
      }
      shape.trigger(type, {
        container,
      });
    });
  },

  /* public */
  getShape(index) {
    return this.getItem(index);
  },

  /* public */
  addShape(shape, index) {
    return this.addItem(shape, index);
  },

  put(shape) {
    this.addShape(shape);
    return shape;
  },

  appendShape(shape) {
    return this.addShape(shape);
  },

  prependShape(shape) {
    return this.addShape(shape, 0);
  },

  replaceShape(replacer, origin) {
    const index = this.indexOf(origin);
    if (index === -1) {
      return;
    }
    this.removeShape(index);
    this.addShape(replacer, index);
    return this;
  },

  addShapeBefore(shape, refer) {
    const index = this.indexOf(refer);
    return this.addShape(shape, index);
  },

  addShapeAfter(shape, refer) {
    const index = this.indexOf(refer);
    return this.addShape(shape, index === -1 ? undefined : index + 1);
  },

  /* public */
  addShapes(shapes) {
    return this.addItems(shapes);
  },

  /* public */
  removeShape(index) {
    return this.removeItem(index);
  },

  getShapes() {
    return this.getItems();
  },

  getShapesByType(name) {
    const shapes = [];

    function getShapes(shape) {
      if (name.toLowerCase() == shape.getType().toLowerCase()) {
        shapes.push(shape);
      }
      if (shape.isShapeContainer) {
        utils.each(shape.getShapes(), (n) => {
          getShapes(n);
        });
      }
    }
    getShapes(this);
    return shapes;
  },

  /* public */
  getShapeById(id) {
    return this.getShapeNode().getElementById(id).shape;
  },

  arrangeShape(shape, index) {
    return this.removeShape(shape).addShape(shape, index);
  },

  /* protected */
  getShapeNode() {
    return this.shapeNode || this.node; // 最佳可能
  },
});

extendClass(Shape, {
  bringTo(index) {
    this.container.arrangeShape(this, index);
    return this;
  },
  bringFront() {
    return this.bringTo(this.container.indexOf(this) + 1);
  },
  bringBack() {
    return this.bringTo(this.container.indexOf(this) - 1);
  },
  bringTop() {
    this.container.removeShape(this).addShape(this);
    return this;
  },
  bringRear() {
    return this.bringTo(0);
  },
  bringRefer(referShape, offset) {
    if (referShape.container) {
      if (this.remove) {
        this.remove();
      }
      referShape.container.addShape(this, referShape.container.indexOf(referShape) + (offset || 0));
    }
    return this;
  },
  bringAbove(referShape) {
    return this.bringRefer(referShape);
  },
  bringBelow(referShape) {
    return this.bringRefer(referShape, 1);
  },
  replaceBy(newShape) {
    if (this.container) {
      newShape.bringAbove(this);
      this.remove();
    }
    return this;
  },
});

export default ShapeContainer;
