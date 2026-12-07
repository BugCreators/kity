import { Paper, Circle, Rect, Text } from '../index.js';

const paper = new Paper('paper').setViewBox(0, 0, 900, 240);
paper.addShape(new Circle(65, 120, 120).fill('#6085e8'));
paper.addShape(new Rect(130, 130, 235, 55, 20).fill('#89c9bb').rotate(8));
paper.addShape(new Text('Hello, Kity!').setX(440).setY(138).setSize(42).fill('#233047'));

const pages = import.meta.glob('../../example/**/*.html', { eager: false });
const list = document.getElementById('examples');
for (const path of Object.keys(pages).sort()) {
  const name = path.replace('../../example/', '');
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = './example/' + name;
  link.textContent = name;
  item.appendChild(link);
  list.appendChild(item);
}
