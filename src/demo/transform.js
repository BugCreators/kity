import kity from '../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body);
  paper.setViewBox(-300, -200, 600, 400);

  paper.setWidth(600).setHeight(400);

  paper.addShape(
    new kity.Path().pipe(function () {
      const d = this.getDrawer();
      d.moveTo(-300, 0).lineTo(300, 0);
      d.moveTo(0, -200).lineTo(0, 200);
      this.stroke('gray');
    }),
  );

  const r = new kity.Path('M0 0 L 150 0 0 50 Z')
    .stroke(
      new kity.Pen().pipe(function () {
        this.setColor('hsl(0, 60%, 50%)');
        this.setWidth(1);
        this.setDashArray([5, 5]);
      }),
    )
    .fill('hsla(0, 50%, 80%, .5)');

  const t = new kity.Path('M0 0 L 150 0 0 50 Z').stroke('red').fill('hsla(0, 50%, 80%, .5)');
  paper.addShape(r);
  paper.addShape(t);
  t.scale(2);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
