import kity from '../index.js';

const Paper = kity.Paper;
const Group = kity.Group;
const Path = kity.Path;

const Matrix = kity.Matrix;
const Animator = kity.Animator;
const easingTable = kity.Easing;

const YMarker = kity.createClass({
  base: Path,
  constructor(x, w, h) {
    this.callBase();
    this.draw(x, w, h);
  },
  draw(x, w, h) {
    const drawer = this.getDrawer();
    const hh = h / 2;
    drawer.moveTo(x, 0);
    drawer.lineTo(x + hh, hh);
    drawer.lineTo(x + w, hh);
    drawer.lineTo(x + w, -hh);
    drawer.lineTo(x + hh, -hh);
    drawer.close();
  },
  mark(y) {
    this.setMatrix(new Matrix().translate(0, y));
  },
});

const MarkerAnimator = kity.createClass({
  base: Animator,
  constructor(beginValue, finishValue) {
    this.callBase(beginValue, finishValue, (marker, value) => {
      marker.mark(value);
    });
  },
});

const EasingGraph = kity.createClass({
  base: Paper,
  constructor(container, easing) {
    this.callBase(container);
    this.setViewBox(0, 0, 200, 120);

    const x = [0, 150],
      y = [30, 90];
    this.draw(easing, x, y);
    this.bind(easing, x, y);
  },
  draw(easing, x, y) {
    this.coordinate = new Group().scale(1, -1).translate(0, 120);
    this.coordinate.addShape(
      new Path().pipe(function () {
        const d = this.getDrawer();
        d.moveTo(x[0], y[0]).lineTo(x[1], y[0]);
        d.moveTo(x[0], y[1]).lineTo(x[1], y[1]);
        this.fill('none');
        this.stroke('#CCC');
      }),
    );
    this.coordinate.addShape(
      new Path().pipe(function () {
        const d = this.getDrawer();
        d.moveTo(x[0], y[0]);
        for (let t = x[0]; t <= x[1]; t += 1) {
          d.lineTo(t, easing(t, y[0], y[1] - y[0], x[1] - x[0]));
        }
        this.fill('none');
        this.stroke('red');
      }),
    );
    this.addShape(this.coordinate);
  },
  bind(easing, x, y) {
    const marker = new YMarker(x[1] + 5, 25, 10);
    marker.mark(y[0]);
    this.coordinate.addShape(marker);
    marker.fill('none');

    const animator = new MarkerAnimator(y[0], y[1]);
    const timeline = animator.create(marker, 1000, easing);

    this.on('mouseover', () => {
      marker.fill('red');
      timeline.play();
    });

    this.on('mouseout', () => {
      marker.fill('none');
      timeline.stop();
      timeline.reset();
    });
  },
});

for (const name in easingTable) {
  const div = document.createElement('div');
  const graph = new EasingGraph(div, easingTable[name]);
  graph.setWidth(200);
  graph.setHeight(120);
  document.body.appendChild(div);
  div.appendChild(document.createTextNode(name));
}

if (typeof window.onload === 'function') {
  const start = window.onload;
  window.onload = null;
  start();
}
