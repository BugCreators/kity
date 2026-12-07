import kity from '../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body);

  paper.setWidth(600).setHeight(400);

  paper.addShape(
    new kity.Text().pipe(function () {
      this.addSpan(new kity.TextSpan('hello ').fill('red'));
      this.addSpan(new kity.TextSpan(' kity').fill('blue'));
      this.setTextAnchor('middle');
      this.setSize(36);

      this.setPath(
        new kity.Path().pipe(function () {
          const d = this.getDrawer();
          d.moveTo(150, 200);
          d.carcTo(200, 450, 200);
          this.fill('none');
          this.stroke('green');
          paper.addShape(this);
        }),
      );
    }),
  );
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
