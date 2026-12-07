import kity from '../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body);

  paper.setWidth(400).setHeight(300);

  const path = new kity.Path();
  path.getDrawer().pipe(function () {
    this.moveTo(10, 10);
    this.lineTo(100, 10);
    this.carcTo(100, 200, 40);
    this.lineTo(10, 200);
    this.close();
  });
  path.stroke(
    new kity.Pen().pipe(function () {
      this.setWidth(5);
      this.setDashArray([10, 5]);
      this.setLineCap('butt');
      this.setLineJoin('round');
      this.setColor('green');
    }),
  );
  path.fill('none');
  paper.addShape(path);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
