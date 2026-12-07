import kity from '../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body);

  function rbox(shape) {
    const box = shape.getRenderBox();
    return new kity.Rect(
      box.width | 0,
      box.height | 0,
      (box.x | 0) + 0.5,
      (box.y | 0) + 0.5,
    ).stroke('green');
  }

  paper.setWidth(600).setHeight(400);

  const rect = new kity.Rect(100, 50).setTranslate(20, 20).fill('blue').setOpacity(0.3);

  const triangle = new kity.RegularPolygon(3, 50)
    .setTranslate(200, 50)
    .setRotate(90)
    .fill('blue')
    .setOpacity(0.3);

  const circle = new kity.Circle(30, 205, 35).setScale(1.5).fill('blue').setOpacity(0.3);

  paper.addShapes([rect, triangle, circle]);
  paper.addShapes([rect, triangle, circle].map(rbox));
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
