import kity from '../index.js';

var paper = new kity.Paper('kity-paper');
var rect = paper.put(new kity.Rect());
var text = paper.put(new kity.Text());

text.setContent('hello kity!');
text.fill('white');
text.setX(100);
text.setY(200);
rect.setBox(text.getBoundaryBox().expand(15));
rect.setRadius(5);
rect.fill('blue');

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
