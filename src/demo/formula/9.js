import kity from '../../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body),
    operand = new kity.Text('∩'),
    up = new kity.Text('n'),
    right = new kity.Text('p'),
    bottom = new kity.Text('1');

  operand.setX(107).setY(100);
  operand.setStyle('font-size', 40);

  right.setStyle('font-size', 18);
  right.setX(135).setY(94);

  up.setStyle('font-size', 18);
  up.setX(117).setY(76);

  bottom.setStyle('font-size', 15);
  bottom.setX(118).setY(117);

  paper.addShape(operand);
  paper.addShape(up);
  paper.addShape(right);
  paper.addShape(bottom);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
