# Kity

基于 SVG 的 JavaScript 矢量图形库，支持图形、路径、文本、渐变、滤镜、坐标变换、动画和事件，可用于 KityFormula 渲染器、解析器和公式编辑器。

- 提供 ES Modules 默认导出、具名导出和浏览器全局对象。
- 支持图形组合、链式调用和自定义类扩展。
- 生产产物兼容 Chromium 86 及以上内核，包括使用该内核的 360 浏览器极速模式；不支持 IE 兼容模式。

## 安装与构建

开发环境需要 Node.js `^20.19.0 || >=22.12.0` 和 npm。在项目根目录执行：

```sh
npm ci
npm run build
```

构建结果位于 `dist/`，包含库文件和示例站点。构建会自动检查 JavaScript 产物的 Chrome 86 语法兼容性及部分较新运行时 API 的使用。

## 使用

### ES Modules

在使用 Vite 等支持 npm 包解析的构建工具的项目中安装 Kity，并通过包名导入：

```html
<div id="paper"></div>
<script type="module" src="/src/main.js"></script>
```

在应用入口（例如 `src/main.js`）中：

```js
import { Paper, Circle } from 'kity';

const paper = new Paper('paper').setWidth(400).setHeight(200);
paper.addShape(new Circle(40, 100, 100).fill('#3861bf'));
```

也可通过默认导入访问完整 API：

```js
import kity from 'kity';
```

### 公式精简入口

公式渲染器可以使用只包含公式所需图形基础类的入口：

```js
import kity from 'kity/formula';
const paper = new kity.Paper('paper');
```

该入口保留 `Circle`、`Group`、`Matrix`、`Paper`、`Path`、`Rect`、`Shape`、`Text`、`Use`、`Utils` 以及类创建方法，不包含动画、滤镜和其他图形扩展。浏览器脚本对应 `dist/kity.formula.js` 和 `dist/kity.formula.min.js`，全局对象为 `KityFormula`。

完整入口依赖浏览器 DOM。浏览器原生模块不会解析 npm 包名；直接使用 `<script type="module">` 时请通过构建工具使用 ES Module，或改用下方经典脚本。

### 浏览器脚本

```html
<div id="paper"></div>
<script src="./dist/kity.min.js"></script>
<script>
  const paper = new Kity.Paper('paper').setWidth(400).setHeight(200);
  paper.addShape(new Kity.Circle(40, 100, 100).fill('#3861bf'));
</script>
```

浏览器脚本产物由构建器生成 `Kity` 全局变量；ES Module 不会修改 `window`。与公式库组合时，按 Kity → Render → Parser → Editor 的顺序加载。

### 构建产物

| 文件                                                 | 说明                         |
| ---------------------------------------------------- | ---------------------------- |
| `dist/kity.esm.js`                                   | ES Modules，默认与具名导出   |
| `dist/kity.js`、`dist/kity.min.js`                   | 浏览器脚本，未压缩与压缩版本 |
| `dist/kitygraph.all.js`、`dist/kitygraph.all.min.js` | 供公式库使用的兼容文件名     |
| `dist/kity.formula.esm.js`                           | 公式精简 ES Module 入口      |
| `dist/kity.formula.js`、`dist/kity.formula.min.js`   | 公式精简浏览器脚本           |

## 开发

```sh
npm run dev
```

打开终端输出的地址查看示例。预览生产构建：

```sh
npm run build
npm run preview
```

源码位于 `src/`，示例页面位于 `example/`，测试和验证脚本位于 `test/`、`scripts/`。滤镜示例图片位于 `assets/images/`，由 Vite 解析并生成资源 URL；不再使用 `public/` 副本。`legacy/` 保存历史资料，不参与当前构建。

## 测试

| 命令                       | 说明                                 |
| -------------------------- | ------------------------------------ |
| `npm run lint`             | JavaScript 和 CSS 检查               |
| `npm run format:check`     | 格式检查                             |
| `npm test`                 | 单元测试                             |
| `npm run test:compat`      | 生产产物兼容性检查，构建时自动执行   |
| `npm run test:browser`     | 示例、公共 API、图形、事件与动画回归 |
| `npm run test:editor`      | 公式编辑器兼容性回归                 |
| `npm run test:integration` | Render / Parser 联调                 |

浏览器测试前，先安装 Chromium 并构建：

```sh
npx playwright install chromium
npm run build
npm run test:browser
```

可通过 `BROWSER_EXECUTABLE` 指定本地 Chromium / Edge；验证 Chrome 86 时需使用实际的 86 内核。`test:browser` 需要 Git 历史中保留基准提交 `592279c`。

编辑器和联调测试默认读取同级 `kityformula-editor`、`kf-render`、`kf-parser` 仓库，可通过 `EDITOR_ROOT`、`RENDER_ROOT`、`PARSER_ROOT` 指定路径。详细对比见 [编辑器兼容性记录](./docs/editor-compatibility.md)。

## 许可证

[BSD-3-Clause](./LICENSE)，原始版权归 Baidu FEX 所有。第三方代码保留各自的许可声明。
