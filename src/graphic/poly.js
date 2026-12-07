import { createClass } from '../core/class.js';
import Path from './path.js';
import PointContainer from './pointcontainer.js';
/*
 * 通过点来决定图形的公共父类
 */

export default createClass('Poly', {
  base: Path,

  mixins: [PointContainer],

  constructor: function (points, closeable) {
    this.callBase();

    //是否可闭合
    this.closeable = !!closeable;

    this.setPoints(points || []);

    this.changeable = true;
    this.update();
  },

  //当点集合发生变化时采取的动作
  onContainerChanged: function () {
    if (this.changeable) {
      this.update();
    }
  },

  update: function () {
    var drawer = this.getDrawer(),
      points = this.getPoints();

    drawer.clear();

    if (!points.length) {
      return this;
    }

    drawer.moveTo(points[0]);

    for (var i = 1, point, len = points.length; i < len; i++) {
      point = points[i];

      drawer.lineTo(point);
    }

    if (this.closeable && points.length > 2) {
      drawer.close();
    }

    return this;
  },
});
