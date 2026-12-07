import kity from '../../index.js';
import Coordinate from './coordinate.js';

const paper = new kity.Paper(document.body);

const coordinate = new Coordinate('black', [-2, 10], [-2, 10]).setTranslate(200.5, 200.5);

coordinate.addShape(new kity.Pie(60, 60).fill('rgba(255,0,0,0.3)').stroke('red'));
coordinate.addShape(new kity.Text('60°').setX(30).setY(20));

paper.addShape(coordinate);

const coordinate2 = new Coordinate('black', [-2, 10], [-2, 10])
  .setTranslate(330.5, 280.5)
  .setScale(1, -1);
coordinate2.addShape(new kity.Text('60°').setX(30).setY(-10).setScale(1, -1));

coordinate2.addShape(new kity.Pie(60, 60).fill('rgba(255,0,0,0.3)').stroke('red'));

paper.addShape(coordinate2);

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
