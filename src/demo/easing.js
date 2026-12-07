import kity from '../index.js';

var Paper = kity.Paper;
var Group = kity.Group;
var Path = kity.Path;

var Matrix = kity.Matrix;
var Animator = kity.Animator;
var easingTable = kity.Easing;

var YMarker = kity.createClass({
  base: Path,
  constructor: function (x, w, h) {
    this.callBase();
    this.draw(x, w, h);
  },
  draw: function (x, w, h) {
    var drawer = this.getDrawer();
    var hh = h / 2;
    drawer.moveTo(x, 0);
    drawer.lineTo(x + hh, hh);
    drawer.lineTo(x + w, hh);
    drawer.lineTo(x + w, -hh);
    drawer.lineTo(x + hh, -hh);
    drawer.close();
  },
  mark: function (y) {
    this.setMatrix(new Matrix().translate(0, y));
  },
});

var MarkerAnimator = kity.createClass({
  base: Animator,
  constructor: function (beginValue, finishValue) {
    this.callBase(beginValue, finishValue, function (marker, value) {
      marker.mark(value);
    });
  },
});

var EasingGraph = kity.createClass({
  base: Paper,
  constructor: function (container, easing) {
    this.callBase(container);
    this.setViewBox(0, 0, 200, 120);

    var x = [0, 150],
      y = [30, 90];
    this.draw(easing, x, y);
    this.bind(easing, x, y);
  },
  draw: function (easing, x, y) {
    this.coordinate = new Group().scale(1, -1).translate(0, 120);
    this.coordinate.addShape(
      new Path().pipe(function () {
        var d = this.getDrawer();
        d.moveTo(x[0], y[0]).lineTo(x[1], y[0]);
        d.moveTo(x[0], y[1]).lineTo(x[1], y[1]);
        this.fill('none');
        this.stroke('#CCC');
      }),
    );
    this.coordinate.addShape(
      new Path().pipe(function () {
        var d = this.getDrawer();
        d.moveTo(x[0], y[0]);
        for (var t = x[0]; t <= x[1]; t += 1) {
          d.lineTo(t, easing(t, y[0], y[1] - y[0], x[1] - x[0]));
        }
        this.fill('none');
        this.stroke('red');
      }),
    );
    this.addShape(this.coordinate);
  },
  bind: function (easing, x, y) {
    var marker = new YMarker(x[1] + 5, 25, 10);
    marker.mark(y[0]);
    this.coordinate.addShape(marker);
    marker.fill('none');

    var animator = new MarkerAnimator(y[0], y[1]);
    var timeline = animator.create(marker, 1000, easing);

    this.on('mouseover', function () {
      marker.fill('red');
      timeline.play();
    });

    this.on('mouseout', function () {
      marker.fill('none');
      timeline.stop();
      timeline.reset();
    });
  },
});

for (var name in easingTable) {
  var div = document.createElement('div');
  var graph = new EasingGraph(div, easingTable[name]);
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
