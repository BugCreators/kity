import utils from './core/utils.js';
import { createClass, extendClass } from './core/class.js';
import Browser from './core/browser.js';
import Box from './graphic/box.js';
import Bezier from './graphic/bezier.js';
import BezierPoint from './graphic/bezierpoint.js';
import Circle from './graphic/circle.js';
import Clip from './graphic/clip.js';
import Color from './graphic/color.js';
import Container from './graphic/container.js';
import Curve from './graphic/curve.js';
import Ellipse from './graphic/ellipse.js';
import Group from './graphic/group.js';
import Gradient from './graphic/gradient.js';
import HyperLink from './graphic/hyperlink.js';
import Image from './graphic/image.js';
import Line from './graphic/line.js';
import LinearGradient from './graphic/lineargradient.js';
import Mask from './graphic/mask.js';
import Matrix from './graphic/matrix.js';
import Marker from './graphic/marker.js';
import Palette from './graphic/palette.js';
import Paper from './graphic/paper.js';
import Path from './graphic/path.js';
import Pattern from './graphic/pattern.js';
import Pen from './graphic/pen.js';
import Point from './graphic/point.js';
import PointContainer from './graphic/pointcontainer.js';
import Polygon from './graphic/polygon.js';
import Polyline from './graphic/polyline.js';
import Pie from './graphic/pie.js';
import RadialGradient from './graphic/radialgradient.js';
import Resource from './graphic/resource.js';
import Rect from './graphic/rect.js';
import RegularPolygon from './graphic/regularpolygon.js';
import Ring from './graphic/ring.js';
import Shape from './graphic/shape.js';
import ShapePoint from './graphic/shapepoint.js';
import ShapeContainer from './graphic/shapecontainer.js';
import Sweep from './graphic/sweep.js';
import Star from './graphic/star.js';
import Text from './graphic/text.js';
import TextSpan from './graphic/textspan.js';
import Use from './graphic/use.js';
import Vector from './graphic/vector.js';
import g from './graphic/geometry.js';
import Animator from './animate/animator.js';
import Easing from './animate/easing.js';
import OpacityAnimator from './animate/opacityanimator.js';
import RotateAnimator from './animate/rotateanimator.js';
import ScaleAnimator from './animate/scaleanimator.js';
import Timeline from './animate/timeline.js';
import TranslateAnimator from './animate/translateanimator.js';
import PathAnimator from './animate/pathanimator.js';
import MotionAnimator from './animate/motionanimator.js';
import { requestFrame, releaseFrame } from './animate/frame.js';
import Filter from './filter/filter.js';
import GaussianblurFilter from './filter/gaussianblurfilter.js';
import ProjectionFilter from './filter/projectionfilter.js';
import ColorMatrixEffect from './filter/effect/colormatrixeffect.js';
import CompositeEffect from './filter/effect/compositeeffect.js';
import ConvolveMatrixEffect from './filter/effect/convolvematrixeffect.js';
import Effect from './filter/effect/effect.js';
import GaussianblurEffect from './filter/effect/gaussianblureffect.js';
import OffsetEffect from './filter/effect/offseteffect.js';
/**
 * @fileOverview kity 暴露的方法或对象
 */

const kity = {
  version: '2.0.0',
  // core
  createClass,
  extendClass,
  Utils: utils,
  Browser,

  // shape
  Box,
  Bezier,
  BezierPoint,
  Circle,
  Clip,
  Color,
  Container,
  Curve,
  Ellipse,
  Group,
  Gradient,
  HyperLink,
  Image,
  Line,
  LinearGradient,
  Mask,
  Matrix,
  Marker,
  Palette,
  Paper,
  Path,
  Pattern,
  Pen,
  Point,
  PointContainer,
  Polygon,
  Polyline,
  Pie,
  RadialGradient,
  Resource,
  Rect,
  RegularPolygon,
  Ring,
  Shape,
  ShapePoint,
  ShapeContainer,
  Sweep,
  Star,
  Text,
  TextSpan,
  Use,
  Vector,
  g,

  // animate
  Animator,
  Easing,
  OpacityAnimator,
  RotateAnimator,
  ScaleAnimator,
  Timeline,
  TranslateAnimator,
  PathAnimator,
  MotionAnimator,
  requestFrame,
  releaseFrame,

  // filter
  Filter,
  GaussianblurFilter,
  ProjectionFilter,

  // effect
  ColorMatrixEffect,
  CompositeEffect,
  ConvolveMatrixEffect,
  Effect,
  GaussianblurEffect,
  OffsetEffect,
};

export default kity;
