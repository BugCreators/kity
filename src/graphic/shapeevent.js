import Matrix from './matrix.js';
import Utils from '../core/utils.js';
import Point from './point.js';
import { createClass } from '../core/class.js';
/*
 * 图形事件包装类
 * */

export default createClass('ShapeEvent', {
  constructor(event) {
    let target = null;

    // dom 事件封装对象
    if (!Utils.isObject(event.target)) {
      this.type = event.type;

      target = event.target;

      // use标签有特殊属性， 需要区别对待
      if (target.correspondingUseElement) {
        target = target.correspondingUseElement;
      }

      this.originEvent = event;
      this.targetShape =
        target.shape ||
        target.paper ||
        (event.currentTarget && (event.currentTarget.shape || event.currentTarget.paper));

      if (event._kityParam) {
        Utils.extend(this, event._kityParam);
      }

      // 普通事件封装对象
    } else {
      Utils.extend(this, event);
    }
  },

  preventDefault() {
    const evt = this.originEvent;

    if (!evt) {
      return true;
    }

    if (evt.preventDefault) {
      evt.preventDefault();

      return evt.cancelable;
    } else {
      evt.returnValue = false;

      return true;
    }
  },

  //当前鼠标事件在用户坐标系中点击的点的坐标位置
  getPosition(refer, touchIndex) {
    if (!this.originEvent) {
      return null;
    }

    const eventClient = this.originEvent.touches
      ? this.originEvent.touches[touchIndex || 0]
      : this.originEvent;

    const target = this.targetShape;
    const targetNode = target.shapeNode || target.node;

    const pScreen = new Point(
      (eventClient && eventClient.clientX) || 0,
      (eventClient && eventClient.clientY) || 0,
    );

    const pTarget = Matrix.transformPoint(pScreen, targetNode.getScreenCTM().inverse());
    const pRefer = Matrix.getCTM(target, refer || 'view').transformPoint(pTarget);

    return pRefer;
  },

  stopPropagation() {
    const evt = this.originEvent;

    if (!evt) {
      return true;
    }

    if (evt.stopPropagation) {
      evt.stopPropagation();
    } else {
      evt.cancelBubble = false;
    }
  },
});
