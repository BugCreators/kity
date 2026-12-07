import kity from '../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body);

  function bbox(shape) {
    const box = shape.getBoundaryBox();
    return new kity.Rect(
      box.width | 0,
      box.height | 0,
      (box.x | 0) + 0.5,
      (box.y | 0) + 0.5,
    ).stroke('red');
  }

  paper.setWidth(600).setHeight(400);

  const rect = new kity.Rect(100, 50, 30, 30).fill('blue').setOpacity(0.5);
  const triangle = new kity.RegularPolygon(3, 50, 200, 50).fill('blue').setOpacity(0.5);
  const circle = new kity.Circle(40, 305, 60).fill('blue').setOpacity(0.5);
  paper.addShapes([rect, triangle, circle]);
  paper.addShapes([rect, triangle, circle].map(bbox));
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
