import svg from './svg.js';
import { createClass } from '../core/class.js';
/**
 * @fileOverview
 *
 * 资源节点基类
 *
 * @author: techird
 * @copyright: Baidu FEX, 2014
 */

export default createClass('Resource', {
  constructor: function (nodeType, paper) {
    this.callBase();
    this.node = svg.createNode(nodeType);
    if (paper) {
      paper.addResource(this);
    }
  },
  toString: function () {
    return 'url(#' + this.node.id + ')';
  },
});
