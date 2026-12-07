import kity from '../../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body),
    operand = new kity.Text('lim'),
    bottom = new kity.Text('n→∞'),
    right = new kity.Text('x'),
    rightSub = new kity.Text('n');

  operand.setX(97).setY(100);
  operand.setStyle('font-size', 30);
  bottom.setX(91).setY(119);
  bottom.setStyle('font-size', 25);
  right.setStyle('font-size', 30);
  right.setX(153).setY(100);
  rightSub.setX(168).setY(104);

  paper.addShape(rightSub);
  paper.addShape(right);
  paper.addShape(bottom);
  paper.addShape(operand);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
