import kity from '../../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body),
    operand = new kity.Text('c'),
    up = new kity.Text('→');

  operand.setX(100).setY(100);
  operand.setStyle('font-size', 20);
  up.setX(98).setY(90);

  paper.addShape(up);
  paper.addShape(operand);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
