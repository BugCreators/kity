import kity from '../../index.js';
/* global kity: true */
const Coordinate = kity.createClass('Coordinate', {
  base: kity.Group,

  constructor(baseColor, gridX, gridY, gridSize) {
    this.callBase();
    baseColor = kity.Color.parse(baseColor || 'black');
    gridX = gridX || [-10, 10];
    gridY = gridY || [-10, 10];
    gridSize = gridSize || 10;

    const x0 = gridX[0] * gridSize;
    const x1 = gridX[1] * gridSize;
    const y0 = gridY[0] * gridSize;
    const y1 = gridY[1] * gridSize;

    const marker = new kity.Marker().pipe(function () {
      this.setWidth(6).setHeight(6);
      this.setRef(3, 0);
      this.setViewBox(0, -5, 10, 10);
      this.addShape(
        new kity.Path().pipe(function () {
          const d = this.getDrawer();
          d.moveTo(0, -5);
          d.lineTo(10, 0);
          d.lineTo(0, 5);
          d.lineTo(0, -5);
          d.close();
          this.fill(baseColor);
        }),
      );
    });

    const alisX = new kity.Path().pipe(function () {
      const d = this.getDrawer();
      d.moveTo(x0, 0);
      d.lineTo(x1, 0);
      this.stroke(baseColor);
      this.whenPaperReady(function (paper) {
        paper.addResource(marker);
        this.setMarker(marker, 'end');
      });
    });

    const alisY = new kity.Path().pipe(function () {
      const d = this.getDrawer();
      d.moveTo(0, y0);
      d.lineTo(0, y1);
      this.stroke(baseColor);
      this.whenPaperReady(function (paper) {
        paper.addResource(marker);
        this.setMarker(marker, 'end');
      });
    });

    const grid = new kity.Path().pipe(function () {
      let ix;
      let iy;

      const d = this.getDrawer();
      for (ix = gridX[0]; ix <= gridX[1]; ix++) {
        d.moveTo(ix * gridSize, y0);
        d.lineTo(ix * gridSize, y1);
      }
      for (iy = gridY[0]; iy <= gridY[1]; iy++) {
        d.moveTo(x0, iy * gridSize);
        d.lineTo(x1, iy * gridSize);
      }
      this.stroke(baseColor);
      this.setOpacity(0.1);

      this.on('mousemove', (e) => {
        const offsetX = e.originEvent.offsetX;
        const offsetY = e.originEvent.offsetY;

        if (offsetY % 10 === 0) {
          refX.setPathData('M' + x0 + ',' + offsetY + 'L' + x1 + ',' + offsetY);
        } else {
          refX.setPathData('M' + x0 + '-1,' + 'L' + x1 + ',-1');
        }

        if (offsetX % 10 === 0) {
          refY.setPathData('M' + offsetX + ',' + y0 + 'L' + offsetX + ',' + y1);
        } else {
          refY.setPathData('M-1' + ',' + y0 + 'L-1' + ',' + y1);
        }
      });
    });

    const refX = new kity.Path().pipe(function () {
      const d = this.getDrawer();
      d.moveTo(x0, -1);
      d.lineTo(x1, -1);
      this.stroke('green');
      this.setOpacity(0.2);
    });

    const refY = new kity.Path().pipe(function () {
      const d = this.getDrawer();
      d.moveTo(-1, y0);
      d.lineTo(-1, y1);
      this.stroke('green');
      this.setOpacity(0.2);
    });

    this.addShapes([grid, alisX, alisY, refX, refY]);
  },
});
export default Coordinate;
