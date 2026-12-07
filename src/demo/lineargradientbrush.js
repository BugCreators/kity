import kity from '../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body);

  paper.setWidth(400).setHeight(300);

  const rect = new kity.Rect(200, 100, 10, 10);
  rect.fill(
    new kity.LinearGradient().pipe(function () {
      this.addStop(0, 'red');
      this.addStop(1, 'blue', 0.5);
      this.setStartPosition(0, 0);
      this.setEndPosition(1, 1);
      paper.addResource(this);
    }),
  );
  paper.addShape(rect);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
