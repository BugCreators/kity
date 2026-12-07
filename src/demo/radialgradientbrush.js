import kity from '../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body);

  paper.setWidth(400).setHeight(300);

  const rect = new kity.Rect(200, 100, 10, 10);
  rect.fill(
    new kity.RadialGradient().pipe(function () {
      this.setCenter(0.5, 0.5);
      this.setRadius(0.8);
      this.setFocal(0.8, 0.2);
      this.addStop(0, 'white');
      this.addStop(1, 'gray');
      paper.addResource(this);
    }),
  );
  paper.addItem(rect);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
