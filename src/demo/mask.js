import kity from '../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body),
    circle = new kity.Circle(100, 200, 200),
    circleMask = new kity.Circle(100, 200, 200),
    mask = new kity.Mask(),
    brush = new kity.LinearGradient();

  brush.addStop('0', 'white');
  brush.addStop('1', 'black');

  circleMask.fill(brush);

  mask.addShape(circleMask);

  circle.maskWith(mask);
  circle.fill('red');

  paper.addResource(brush);
  paper.addResource(mask);

  paper.addShape(circle);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
