import kity from '../../index.js';
import filterImage from '../../../assets/images/filter-example.jpg';

window.onload = function () {
  const paper = new kity.Paper(document.body),
    filter = new kity.GaussianblurFilter(),
    image = new kity.Image(filterImage, 300, 500, 50, 50);

  paper.addResource(filter);
  image.applyFilter(filter);

  paper.addShape(image);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
