import kity from '../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body),
    circle = new kity.Circle(100, 200, 200),
    clip = new kity.Clip(),
    rect = new kity.Rect(200, 100, 100, 100);

  paper.addShape(circle);
  circle.fill('red');
  clip.addShape(rect);
  paper.addResource(clip);
  circle.clipWith(clip);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
