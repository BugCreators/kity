import utils from './core/utils.js';
import { createClass, extendClass } from './core/class.js';
import Circle from './graphic/circle.js';
import Group from './graphic/group.js';
import Matrix from './graphic/matrix.js';
import Paper from './graphic/paper.js';
import Path from './graphic/path.js';
import Rect from './graphic/rect.js';
import Shape from './graphic/shape.js';
import Text from './graphic/text.js';
import Use from './graphic/use.js';

/**
 * The Kity surface required by kityformula-render.
 *
 * Keeping this entry separate from the full graphics API makes the formula
 * renderer usable without publishing unrelated shapes, filters, and animation
 * helpers.
 */
const formula = {
  createClass,
  extendClass,
  Utils: utils,
  Circle,
  Group,
  Matrix,
  Paper,
  Path,
  Rect,
  Shape,
  Text,
  Use,
};

export {
  createClass,
  extendClass,
  utils as Utils,
  Circle,
  Group,
  Matrix,
  Paper,
  Path,
  Rect,
  Shape,
  Text,
  Use,
};
export default formula;
