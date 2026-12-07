# Kity

基于 SVG 的矢量图形库，提供图形、路径、文本、渐变、滤镜、坐标变换、动画与事件 API。保留原有浏览器接口，并提供原生 ES Modules 入口，可供 KityFormula Render、Parser 和公式编辑器使用。

## 开发与构建

工具链与同级 `kf-render`、`kf-parser` 保持一致：Vite、原生 ES Modules、Oxlint、Stylelint、Prettier、Node 内置测试和 npm，开发依赖使用相同版本范围。需要 Node.js `^20.19.0 || >=22.12.0` 和支持 lockfile v3 的 npm。

```sh
npm ci
npm run dev
npm run lint
npm run format:check
npm test
npm run build
npm run preview
```

首页列出全部 49 个示例，覆盖基本图形、曲线、坐标系、动画、滤镜和公式排版。保留 `example/` 原有页面路径。构建先生成示例站点，再生成库文件，统一输出至 `dist/`；可整体部署到静态服务器根目录或子目录。

## 目录约定

| 路径                          | 用途                                             |
| ----------------------------- | ------------------------------------------------ |
| `src/index.js`                | 默认导出、具名导出与浏览器全局注册               |
| `src/kity.js`                 | 完整公共 API                                     |
| `src/core/`                   | 类、工具函数、浏览器信息                         |
| `src/graphic/`                | SVG 图形、文本、路径和几何运算                   |
| `src/animate/`                | 动画器、时间线和帧调度                           |
| `src/filter/`                 | SVG 滤镜和效果                                   |
| `src/demo/`、`assets/styles/` | 示例脚本和样式                                   |
| `example/`、`public/example/` | 示例页面和静态图片                               |
| `test/`、`scripts/`           | 单元测试、浏览器和编辑器回归                     |
| `legacy/`                     | 旧综合 demo、SeaJS / jQuery 和测试工具的历史资料 |

项目源码采用 ESM、`const` / `let`、对象与方法简写、箭头回调、解构和剩余参数 / 展开语法。依赖动态 `this` 的类方法、事件回调及构造协议保留原有调用语义；参数重载仍区分省略、`undefined` 与 `null`。移除 Grunt、Bower 和 SeaJS 开发入口。历史资料保留在 `legacy/`，不参与当前构建或代码检查。

## ES Modules 接入

先构建，再在浏览器页面中导入：

```html
<div id="paper"></div>
<script type="module">
  import { Paper, Rect, Text } from './dist/kity.esm.js';

  const paper = new Paper('paper').setWidth(600).setHeight(300);
  const text = paper.put(new Text('Hello Kity!').setX(100).setY(150).setSize(32));
  text.fill('white');
  const rect = new Rect().setBox(text.getBoundaryBox().expand(15));
  rect.setRadius(8).fill('#3861bf');
  paper.prependShape(rect);
</script>
```

所有 68 个原有公共字段均可通过具名导出访问，默认导出为完整 Kity 对象。入口同时注册 `window.kity`，供后续加载的渲染器和编辑器使用。完整入口依赖浏览器 DOM，不用于 Node 服务端 SVG 渲染。

## 浏览器脚本接入

```html
<div id="paper"></div>
<script src="./dist/kity.min.js"></script>
<script>
  const paper = new kity.Paper('paper');
  paper.addShape(new kity.Circle(40, 80, 80).fill('#3861bf'));
</script>
```

| 文件                                       | 用途                                     |
| ------------------------------------------ | ---------------------------------------- |
| `kity.esm.js`                              | ESM，默认与具名导出                      |
| `kity.js`、`kity.min.js`                   | 原有文件名，浏览器未压缩与压缩版本       |
| `kitygraph.all.js`、`kitygraph.all.min.js` | Render / Parser / 编辑器使用的兼容文件名 |

浏览器脚本注册 `window.kity`，并通过 `window.Kity` 提供模块导出。与公式库组合时，按 Kity → Render → Parser → Editor 顺序加载。本分支不会替换相邻仓库中已保存的 Kity 副本；验证通过 HTTP 替换依赖完成。

## 类与扩展兼容

保留 `createClass`、`extendClass`、`base`、`callBase`、`mixin`、`callMixin`、`getClass` 和 `getType`，以及 `__Kity*` 类元数据。类方法通过显式上下文调用父类和混入方法，支持 ESM 严格模式，移除了 `eval` 与 `arguments.callee.caller`。

```js
import { createClass, Rect } from './dist/kity.esm.js';

const Highlight = createClass('Highlight', {
  base: Rect,
  constructor(width, height) {
    this.callBase(width, height);
    this.fill('#fff2b5');
  },
});
```

混入、自动构造函数以及渲染器动态替换 `__KityConstructor` 的协议均有回归覆盖。父类调用应直接在同步类方法内进行。

## 验证

- `npm run lint`：JavaScript 正确性检查和 CSS 标准规则，额外要求 `no-var`、`prefer-const`、`object-shorthand`、`prefer-arrow-callback`，保持现代语法风格。
- `npm run format:check`：2 空格、LF、JavaScript 单引号。
- `npm test`：20 项测试，覆盖继承、混入、异常上下文恢复、编辑器扩展、事件、矩阵重载、对象合并、颜色、边界与路径。
- `npm run test:compat`：构建后检查 `dist/` 全部 JavaScript，验证按 `chrome86` 转换时无需继续降低语法，并扫描 `Object.hasOwn`、`Array.at` 等较新运行时 API。该检查自动在 `npm run build` 末尾执行；它是静态防护，不能替代目标浏览器实测。
- `npm run test:browser`：构建后验证首页、49 个示例及子目录部署，并核对 5 种库输出的 68 个公共字段、SVG、边界框、变换参数重载、路径绘制、事件和旋转动画。相对椭圆弧 `arcBy` 使用数组接收参数，修复旧 `arguments` 对象被写入路径字符串的问题。
- `npm run test:editor`：与同级编辑器现用 Kity 对照，核对公共 API、类方法和静态成员，验证 19 组公式的 SVG、排版与源码，以及光标、鼠标选区、输入删除、撤销重做、缩放、矩阵增行增列和 PNG 导出；覆盖全部 5 种产物。可通过 `EDITOR_ROOT` 指定编辑器目录。对比依据与差异见 [编辑器兼容性记录](./docs/editor-compatibility.md)。

`npm run test:integration` 验证同级现代化 Render 的 20 个示例和 Parser 的 3 个页面能使用本次构建的 Kity。编辑器与联调测试将相邻项目构建到本仓库 `.build_tmp/` 后静态加载，以免开发服务器的新浏览器要求干扰生产兼容性检查。默认读取相邻仓库，也可通过 `RENDER_ROOT` 和 `PARSER_ROOT` 指定路径。

浏览器测试使用 Playwright，首次运行安装 Chromium：

```sh
npx playwright install chromium
npm run build
npm run test:browser
npm run test:editor
npm run test:integration
```

也可通过 `BROWSER_EXECUTABLE` 指定本地 Chromium / Edge 可执行文件。SVG 基准来自重构前提交 `592279c` 的 `dist/kity.js`，位于 `test/fixtures/legacy-svg.json`，并记录 SHA256。浏览器测试从 Git 读取该固定版本并核对哈希，在相同浏览器中运行旧版与新产物，逐项比较完整 SVG 和边界框，避免不同内核的字体度量差异造成误报；测试需要本地保留该提交。

生产构建的 JavaScript 与 CSS 均指定 `chrome86`，包括 ESM、未压缩和压缩的全部库产物及示例页面，面向 360 浏览器的 Chromium 86 极速模式及更新内核。该范围不包含 IE 兼容模式。Vite 开发服务器与构建脚本使用当前工具链所需的浏览器 / Node.js 版本，生产产物的兼容目标独立于开发环境。

构建只转换语法，不自动补齐运行时 API；源码使用目标内核已有能力，新增 API 需要先核对兼容性。目标内核验证时，将 `BROWSER_EXECUTABLE` 指向实际 Chromium 86 可执行文件后运行三组浏览器回归；修改 User-Agent 不会改变内核版本。

2026-12-07 已在 Windows 上使用真实 `Chromium 86.0.4238.0`（Playwright 官方历史构建 `799411`）通过三组回归：49 个示例、全部 5 种产物、编辑器 19 组公式及交互，以及 Render / Parser 联调；本地 Edge `158.0.4370.61` 也已通过。另通过 20 项单元测试和全部 53 个 JavaScript 产物的静态检查。此处验证的是 Chromium 内核，未单独验证 360 浏览器外壳。

## 版权与许可

BSD-3-Clause，见 [LICENSE](./LICENSE)。保留 Baidu FEX 原始版权声明，构建产物附带完整许可。动画缓动函数等第三方代码保留其原有许可声明。
