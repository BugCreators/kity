import utils from '../core/utils.js';
import Box from './box.js';
import Point from './point.js';
import { createClass } from '../core/class.js';

const mPattern = /matrix\s*\((.+)\)/i;

// 注意，合并的结果是先执行m2，再执行m1的结果
function mergeMatrixData(m2, m1) {
  return {
    a: m1.a * m2.a + m1.c * m2.b,
    b: m1.b * m2.a + m1.d * m2.b,
    c: m1.a * m2.c + m1.c * m2.d,
    d: m1.b * m2.c + m1.d * m2.d,
    e: m1.a * m2.e + m1.c * m2.f + m1.e,
    f: m1.b * m2.e + m1.d * m2.f + m1.f,
  };
}

function d2r(deg) {
  return (deg * Math.PI) / 180;
}

const Matrix = createClass('Matrix', {
  constructor(...args) {
    if (args.length) {
      this.setMatrix(...args);
    } else {
      this.setMatrix(1, 0, 0, 1, 0, 0);
    }
  },

  translate(x, y) {
    this.m = mergeMatrixData(this.m, {
      a: 1,
      c: 0,
      e: x,
      b: 0,
      d: 1,
      f: y,
    });
    return this;
  },

  rotate(deg) {
    const rad = d2r(deg);
    const sin = Math.sin(rad),
      cos = Math.cos(rad);
    this.m = mergeMatrixData(this.m, {
      a: cos,
      c: -sin,
      e: 0,
      b: sin,
      d: cos,
      f: 0,
    });
    return this;
  },

  scale(sx, sy) {
    if (sy === undefined) {
      sy = sx;
    }
    this.m = mergeMatrixData(this.m, {
      a: sx,
      c: 0,
      e: 0,
      b: 0,
      d: sy,
      f: 0,
    });
    return this;
  },

  skew(degX, degY) {
    if (degY === undefined) {
      degY = degX;
    }
    const tx = Math.tan(d2r(degX)),
      ty = Math.tan(d2r(degY));
    this.m = mergeMatrixData(this.m, {
      a: 1,
      c: tx,
      e: 0,
      b: ty,
      d: 1,
      f: 0,
    });
    return this;
  },

  /**
   * 获得反转矩阵
   *
   * 这是我解方程算出来的
   */
  inverse() {
    const { a, b, c, d, e, f } = this.m;

    const k = a * d - b * c;
    const aa = d / k;
    const bb = -b / k;
    const cc = -c / k;
    const dd = a / k;
    const ee = (c * f - e * d) / k;
    const ff = (b * e - a * f) / k;
    return new Matrix(aa, bb, cc, dd, ee, ff);
  },

  setMatrix(a, b, c, d, e, f) {
    if (arguments.length === 1) {
      this.m = utils.clone(a);
    } else {
      this.m = {
        a,
        b,
        c,
        d,
        e,
        f,
      };
    }
    return this;
  },

  getMatrix() {
    return utils.clone(this.m);
  },

  getTranslate() {
    const m = this.m;
    return {
      x: m.e / m.a,
      y: m.f / m.d,
    };
  },

  mergeMatrix(matrix) {
    return new Matrix(mergeMatrixData(this.m, matrix.m));
  },

  merge(matrix) {
    return this.mergeMatrix(matrix);
  },

  toString() {
    return this.valueOf().join(' ');
  },

  valueOf() {
    const m = this.m;
    return [m.a, m.b, m.c, m.d, m.e, m.f];
  },

  equals(matrix) {
    const m1 = this.m,
      m2 = matrix.m;
    return (
      m1.a == m2.a && m1.b == m2.b && m1.c == m2.c && m1.d == m2.d && m1.e == m2.e && m1.f == m2.f
    );
  },

  transformPoint(...point) {
    return Matrix.transformPoint(...point, this.m);
  },

  transformBox(box) {
    return Matrix.transformBox(box, this.m);
  },

  clone() {
    return new Matrix(this.m);
  },
});

Matrix.parse = function (str) {
  let match;
  const f = parseFloat;
  if (str instanceof Array) {
    return new Matrix({
      a: str[0],
      b: str[1],
      c: str[2],
      d: str[3],
      e: str[4],
      f: str[5],
    });
  }
  if ((match = mPattern.exec(str))) {
    let values = match[1].split(',');
    if (values.length != 6) {
      values = match[1].split(' '); //ie
    }
    return new Matrix({
      a: f(values[0]),
      b: f(values[1]),
      c: f(values[2]),
      d: f(values[3]),
      e: f(values[4]),
      f: f(values[5]),
    });
  }
  return new Matrix();
};

Matrix.transformPoint = function (x, y, m) {
  if (arguments.length === 2) {
    m = y;
    y = x.y;
    x = x.x;
  }
  return new Point(m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f);
};

Matrix.transformBox = function (box, matrix) {
  let xMin = Number.MAX_VALUE;
  let xMax = -Number.MAX_VALUE;
  let yMin = Number.MAX_VALUE;
  let yMax = -Number.MAX_VALUE;
  const bps = [
    [box.x, box.y],
    [box.x + box.width, box.y],
    [box.x, box.y + box.height],
    [box.x + box.width, box.y + box.height],
  ];
  let bp;
  let rp;
  const rps = [];
  while ((bp = bps.pop())) {
    rp = Matrix.transformPoint(bp[0], bp[1], matrix);
    rps.push(rp);
    xMin = Math.min(xMin, rp.x);
    xMax = Math.max(xMax, rp.x);
    yMin = Math.min(yMin, rp.y);
    yMax = Math.max(yMax, rp.y);
  }
  box = new Box({
    x: xMin,
    y: yMin,
    width: xMax - xMin,
    height: yMax - yMin,
  });
  utils.extend(box, {
    closurePoints: rps,
  });
  return box;
};

// 获得从 node 到 refer 的变换矩阵
Matrix.getCTM = function (target, refer) {
  let ctm = {
    a: 1,
    b: 0,
    c: 0,
    d: 1,
    e: 0,
    f: 0,
  };
  const node = target.shapeNode || target.node;

  refer = refer || 'parent';
  /**
   * 由于新版chrome(dev 48.0)移除了getTransformToElement这个方法可能导致报错，这里做兼容处理
   * @Date 2015-11-12
   * @Editor Naixor
   */
  function getTransformToElement(target, source) {
    let matrix;
    try {
      matrix = source.getScreenCTM().inverse();
    } catch {
      throw new Error("Can not inverse source element' ctm.");
    }
    return matrix.multiply(target.getScreenCTM());
  }

  // 根据参照坐标系选区的不一样，返回不同的结果
  switch (refer) {
    case 'screen':
      // 以浏览器屏幕为参照坐标系
      ctm = node.getScreenCTM();
      break;

    case 'doc':
    case 'paper':
      // 以文档（Paper）为参照坐标系
      ctm = node.getCTM();
      break;

    case 'view':
    case 'top':
      // 以顶层绘图容器（视野）为参照坐标系
      if (target.getPaper()) {
        ctm =
          node.getTransformToElement !== undefined
            ? node.getTransformToElement(target.getPaper().shapeNode)
            : getTransformToElement(node, target.getPaper().shapeNode);
      }
      break;

    case 'parent':
      // 以父容器为参照坐标系
      if (target.node.parentNode) {
        ctm =
          node.getTransformToElement !== undefined
            ? node.getTransformToElement(target.node.parentNode)
            : getTransformToElement(node, target.node.parentNode);
      }
      break;

    default:
      // 其他情况，指定参照物
      if (refer.node) {
        ctm =
          node.getTransformToElement !== undefined
            ? node.getTransformToElement(refer.shapeNode || refer.node)
            : getTransformToElement(node, refer.shapeNode || refer.node);
      }
  }
  return ctm ? new Matrix(ctm.a, ctm.b, ctm.c, ctm.d, ctm.e, ctm.f) : new Matrix();
};

export default Matrix;
