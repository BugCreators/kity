import kity from '../../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body),
    operand = new kity.Text('∑'),
    bottom = new kity.Text('k=1'),
    right = new kity.Text('k'),
    rightSup = new kity.Text('2'),
    up = new kity.Text('N');

  operand.setX(100).setY(100);
  operand.setStyle('font-size', 40);
  up.setX(108).setY(70);
  bottom.setX(104).setY(125);
  right.setStyle('font-size', 30);
  right.setX(130).setY(102);
  rightSup.setX(140).setY(85);

  paper.addShape(up);
  paper.addShape(rightSup);
  paper.addShape(right);
  paper.addShape(bottom);
  paper.addShape(operand);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
