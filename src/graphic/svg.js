const doc = document;
let id = 0;
const svg = {
  createNode(name) {
    const node = doc.createElementNS(svg.ns, name);
    node.id = 'kity_' + name + '_' + id++;
    return node;
  },
  defaults: {
    stroke: 'none',
    fill: 'none',
  },
  xlink: 'http://www.w3.org/1999/xlink',
  ns: 'http://www.w3.org/2000/svg',
};
export default svg;
