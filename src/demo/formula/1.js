import kity from '../../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body),
    operand = new kity.Text('a'),
    sub = new kity.Text('2');

  operand.setX(100).setY(100);
  operand.setStyle('font-size', 32);
  sub.setX(115).setY(90);

  paper.addShape(operand);
  paper.addShape(sub);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
