import { createClass } from '../core/class.js';
export default createClass('Data', {
  constructor() {
    this._data = {};
  },
  setData(name, value) {
    this._data[name] = value;
    return this;
  },
  getData(name) {
    return this._data[name];
  },
  removeData(name) {
    delete this._data[name];
    return this;
  },
});
