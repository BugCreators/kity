import kity from '../index.js';

window.onload = function () {
  const paper = new kity.Paper(document.body);

  paper.setWidth(800).setHeight(400);

  paper.addShape(new kity.Line(0, 200.5, 600, 200.5).stroke('#CCC'));
  paper.addShape(new kity.Text('English 中文字').setY(200).setVerticalAlign('middle'));
  paper.addShape(
    new kity.HyperLink().pipe(function () {
      this.addShape(new kity.Text('English 中文字').setY(200).setX(150).setSize(20));
      this.setHref('http://www.baidu.com');
    }),
  );
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
