import kity from '../../../index.js';

window.onload = function () {
  const paper = new kity.Paper('container'),
    effect = new kity.ConvolveMatrixEffect(),
    filter = new kity.Filter(),
    image = new kity.Image('../1.jpg', 300, 500, 50, 50);

  // 边缘增强效果
  effect.set('kernelMatrix', '-1 -1 -1 -1 8 -1 -1 -1 -1');
  effect.set('preserveAlpha', true);

  filter.addEffect(effect);

  paper.addResource(filter);
  image.applyFilter(filter);

  paper.addShape(image);
};

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
