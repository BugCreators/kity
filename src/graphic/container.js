import { createClass } from '../core/class.js';
function itemRemove() {
  this.container.removeItem(this);
  return this;
}
export default createClass('Container', {
  getItems() {
    return this.items || (this.items = []);
  },
  getItem(index) {
    return this.getItems()[index];
  },
  getFirstItem() {
    return this.getItem(0);
  },
  getLastItem() {
    return this.getItem(this.getItems().length - 1);
  },
  indexOf(item) {
    return this.getItems().indexOf(item);
  },
  eachItem(fn) {
    const items = this.getItems();
    const length = items.length;
    let i;
    for (i = 0; i < length; i++) {
      fn.call(this, i, items[i]);
    }
    return this;
  },
  addItem(item, pos, noEvent) {
    const items = this.getItems(),
      length = items.length;

    if (~items.indexOf(item)) {
      return this;
    }
    if (!(pos >= 0 && pos < length)) {
      pos = length;
    }
    items.splice(pos, 0, item);
    if (typeof item === 'object') {
      item.container = this;
      item.remove = itemRemove;
    }
    this.handleAdd(item, pos);
    if (!noEvent) {
      this.onContainerChanged('add', [item]);
    }
    return this;
  },
  addItems(items) {
    for (let i = 0, l = items.length; i < l; i++) {
      this.addItem(items[i], -1, true);
    }
    this.onContainerChanged('add', items);
    return this;
  },
  setItems(items) {
    return this.clear().addItems(items);
  },
  appendItem(item) {
    return this.addItem(item);
  },
  prependItem(item) {
    return this.addItem(item, 0);
  },
  removeItem(pos, noEvent) {
    if (typeof pos !== 'number') {
      return this.removeItem(this.indexOf(pos));
    }

    const items = this.getItems(),
      item = items[pos];

    if (item === undefined) {
      return this;
    }
    items.splice(pos, 1);
    if (item.container) {
      delete item.container;
    }
    if (item.remove) {
      delete item.remove;
    }

    this.handleRemove(item, pos);

    if (!noEvent) {
      this.onContainerChanged('remove', [item]);
    }

    return this;
  },
  clear() {
    const removed = [];
    let item;
    while ((item = this.getFirstItem())) {
      removed.push(item);
      this.removeItem(0, true);
    }
    this.onContainerChanged('remove', removed);
    return this;
  },
  onContainerChanged(_type, _items) {},

  handleAdd(_item, _index) {},

  handleRemove(_item, _index) {},
});
