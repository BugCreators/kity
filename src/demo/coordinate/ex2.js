import kity from '../../index.js';
import Coordinate from './coordinate.js';

function boxString(box) {
  return [box.x, box.y, box.width, box.height].join(', ');
}

const paper = new kity.Paper(document.body).pipe(function () {
  const width = 800,
    height = 800;
  this.setWidth(width).setHeight(height);
  this.setViewBox(-140.5, -140.5, width, height);

  this.addShape(
    new Coordinate('black', [-13, 49], [-13, 49]).pipe(function () {
      this.addShape(new kity.Text('参照坐标系').setVerticalAlign('bottom').setX(5).setY(-5));
    }),
  );
});

const rect = new Coordinate('red', [-2, 10], [-2, 10]).pipe(function () {
  this.addShape(
    new kity.Text('自身坐标系').fill('red').setVerticalAlign('bottom').setX(5).setY(-5),
  );

  this.addShape(
    (this.body = new kity.Rect(50, 50, 0, 0)
      .fill('rgba(255, 0, 0, 0.5)')
      .stroke('red')
      .setStyle('cursor', 'move')),
  );
});

paper.addShape(rect);
rect.setTranslate(30, 40);

rect.addShape(
  (rect.text = new kity.Text()
    .setContent('getBoundaryBox: ' + boxString(rect.body.getBoundaryBox()))
    .fill('red')
    .setVerticalAlign('top')
    .setX(150)
    .setY(20)),
);

paper.addShape(
  (paper.text = new kity.Text()
    .setContent('getRenderBox: ' + boxString(rect.body.getRenderBox(paper)))
    .setVerticalAlign('bottom')
    .setX(150)
    .setY(-5)),
);

let downposition = null;
rect.on('mousedown', (e) => {
  downposition = e.getPosition(rect);
});
paper.on('mousemove', (e) => {
  if (!downposition) return;
  rect.setTranslate(e.getPosition().offset(-downposition.x, -downposition.y));
  rect.text.setContent('getBoundaryBox: ' + boxString(rect.body.getBoundaryBox()));
  paper.text.setContent('getRenderBox: ' + boxString(rect.body.getRenderBox(paper)));
});
paper.on('mouseup', () => {
  downposition = null;
});

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
