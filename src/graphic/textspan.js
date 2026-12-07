import TextContent from './textcontent.js';
import Styled from './styled.js';
import { createClass } from '../core/class.js';

export default createClass('TextSpan', {
  base: TextContent,
  mixins: [Styled],
  constructor: function (content) {
    this.callBase('tspan');
    this.setContent(content);
  },
});
