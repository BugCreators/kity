import kity from '../../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body),
    operand = new kity.Text('hij'),
    up = new kity.Line(100, 60, 140, 60);

  operand.setX(100).setY(100);
  operand.setStyle('font-size', 40);
  up.stroke('black', 1);

  paper.addShape(up);
  paper.addShape(operand);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
