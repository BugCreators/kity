import kity from '../index.js';

window.onload = function () {
  const paper1 = new kity.Paper(document.body);
  const paper2 = new kity.Paper(document.body);

  paper1.setWidth(400).setHeight(300);
  paper2.setWidth(400).setHeight(300);

  const rect1 = new kity.Rect(60, 40, 10, 10);
  rect1.fill('blue');
  paper1.addShape(rect1);

  const rect2 = new kity.Rect(60, 40, 10, 10);
  rect2.fill('red');
  paper2.addShape(rect2);

  paper1.setViewBox(0, 0, 400, 300);
  paper2.setViewBox(-100, -75, 200, 150);

  paper1.addShape(new kity.Text('viewbox = (0, 0, 400, 300)').setX(10).setY('50%'));
  paper2.addShape(
    new kity.Text('viewbox = (-100, -75, 200, 150)').setX(-95).setY(0).setStyle({
      'font-size': '6pt',
    }),
  );
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
