import kity from '../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body);

  paper.setWidth(400).setHeight(300);

  const rect = new kity.Rect(200, 100, 40, 40);
  rect.fill(
    new kity.Pattern().pipe(function () {
      const colors = ['red', 'blue', 'yellow', 'green'];
      this.setWidth(40);
      this.setHeight(40);
      this.addShapes([
        new kity.Circle(5, 10, 10).fill(colors.shift()),
        new kity.Circle(5, 30, 10).fill(colors.shift()),
        new kity.Circle(5, 10, 30).fill(colors.shift()),
        new kity.Circle(5, 30, 30).fill(colors.shift()),
      ]);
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
