import kity from '../index.js';

window.onload = function () {
  var paper = new kity.Paper(document.body);

  paper.setWidth(600).setHeight(400);

  var Curve2 = kity.createClass({
    base: kity.Group,
    constructor: function (x, y, s) {
      this.callBase();
      var points = [
        new kity.ShapePoint(15, 100),
        new kity.ShapePoint(105, 10),
        new kity.ShapePoint(195, 190),
        new kity.ShapePoint(285, 100),
      ];
      var curve = new kity.Curve(points).fill('none').stroke('black').setSmoothFactor(s);
      this.addShape(curve);
      for (var i = 0; i < points.length; i++) {
        var p = points[i];
        this.addShape(new kity.Rect(6, 6, p.x - 3, p.y - 3).fill('red'));
      }
      this.addShape(new kity.Text('k = ' + s).setX(180).setY(50).fill('blue'));
      this.scale(0.8).translate(x, y);
    },
  });

  paper.addShapes([
    new Curve2(0, 0, 0),
    new Curve2(300, 0, 0.5),
    new Curve2(0, 200, 1),
    new Curve2(300, 200, 5),
  ]);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
