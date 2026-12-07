import kity from '../index.js';

window.onload = function () {
  const paper = new kity.Paper('kity_paper');

  const rect = paper.put(new kity.Rect());
  const text = paper.put(new kity.Text());

  text.setContent('hello kity!');
  text.fill('white');
  text.setX(100);
  text.setY(200);

  rect.setBox(text.getBoundaryBox().expand(15, 10, 15, 10));
  rect.setRadius(5);
  rect.fill('blue');
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
