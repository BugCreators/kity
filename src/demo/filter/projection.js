import kity from '../../index.js';
import filterImage from '../../../assets/images/filter-example.jpg';

window.onload = function () {
  const paper = new kity.Paper(document.body),
    filter = new kity.ProjectionFilter(5, 10, 10),
    image = new kity.Image(filterImage, 300, 500, 50, 50);

  filter.setColor('rgba( 255, 0, 0, 0.3 )');

  paper.addResource(filter);
  image.applyFilter(filter);

  paper.addShape(image);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
