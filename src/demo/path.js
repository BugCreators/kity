import kity from '../index.js';

const paper = new kity.Paper(document.body).pipe(function () {
  this.setWidth(900);
  this.setHeight(600);
  this.setViewBox(0, 0, 400, 300);
});

const path = new kity.Path().pipe(function () {
  this.getDrawer().pipe((d) => {
    d.moveTo(10, 10);
    d.carcTo(60, 100, 100);
    d.lineTo(200, 50);
    d.close();
  });
  this.fill('none');
  this.stroke('red');
});

paper.addShape(path);

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
