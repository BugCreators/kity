import { createClass } from '../core/class.js';
import Path from './path.js';
import PointContainer from './pointcontainer.js';
/*
 * 通过点来决定图形的公共父类
 */

export default createClass('Poly', {
  base: Path,

  mixins: [PointContainer],

  constructor(points, closeable) {
    this.callBase();

    //是否可闭合
    this.closeable = !!closeable;

    this.setPoints(points || []);

    this.changeable = true;
    this.update();
  },

  //当点集合发生变化时采取的动作
  onContainerChanged() {
    if (this.changeable) {
      this.update();
    }
  },

  update() {
    const drawer = this.getDrawer(),
      points = this.getPoints();

    drawer.clear();

    if (!points.length) {
      return this;
    }

    drawer.moveTo(points[0]);

    for (let i = 1; i < points.length; i++) {
      const point = points[i];

      drawer.lineTo(point);
    }

    if (this.closeable && points.length > 2) {
      drawer.close();
    }

    return this;
  },
});
