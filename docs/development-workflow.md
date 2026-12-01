# macOS Components 开发与发布流程

## 当前基线

- 文档框架已覆盖 42 个组件和 84 份中英文 Markdown。Sidebar、页面目录和现有组件路由可沿用。
- 本地 Button 和 IconButton 已有四张真实预览卡片。Button 仍有单独定义的尺寸、圆角、内边距和字号规则，下一批先迁移为直接引用 Desktop Tokens。
- 本地文档站已统一磨砂顶栏、侧栏和标题位置。上次确认的生产版本为 `5a4d333`，发布时以 GitHub 提交和 Vercel 部署结果核对版本。

## Markdown 原稿

将本批控件的 Markdown 放到仓库根目录的 `md/`。文件名可以沿用控件路由，例如 `checkbox.md` 和 `checkbox.en.md`。如有单独的实施说明，也可放在同一目录。

处理时读取原稿和实施说明，按控件及语言匹配 `apps/docs/content/components/` 下的正式文档。把指定文案直接替换到对应文件，保留正式文件名、原有路由和 12 个章节。若只有一种语言的原稿，先替换对应语言，并同步另一版本中受实现变更影响的规格。交付时说明处理了哪些语言版本。

同一批次包含文档替换、控件开发和 Live Preview 开发。遇到原稿与最新版 Desktop Design Tokens、实际 API 或交互有差异时，先核对再对齐，并在交付中说明。

## 每批开发步骤

| 步骤 | 产出与验收 |
| --- | --- |
| 1. 定参考场景 | 固定目标 macOS 版本、原生控件及样式、尺寸档和状态。先核对 CGP 的公开 API、实际样式和现有文档。 |
| 2. 建立原生基准 | 依据 [设计规范](design.md) 记录官方指南、同版本设计节点或原生测量。区分布局框、可见轮廓和文字基线，记录浅深外观、背景及单位。缺项标为待核对。 |
| 3. 核对差异 | 在组件的 Design Specifications 对照原生值、当前 Token 或 CSS、浏览器实测值和差异。先处理尺寸、圆角、间距、字体、图标和语义配色。 |
| 4. 实施与复测 | 按证据更新对应 Token 和组件用法，保留公开属性和默认值。用同状态的原生与网页预览复测几何和配色，检查键盘、焦点和禁用行为。 |
| 5. 更新网站 | 概览先给用途和实时预览，再给结构说明。复用共享预览卡片的预览、代码、复制和浅深色切换。中英文同步，保留 12 个章节和现有链接。 |
| 6. 交付 | 记录实测条件、浏览器检查结果和未核对项。按授权同步与发布。 |

### Button 范例

首轮选择普通文本 Button 的 `regular` 档。记录 CGP 的 24 CSS px 高度、6 CSS px 圆角、16 CSS px 横向内边距和 13 CSS px 字号。为中性与强调变体分别核对浅色、深色和禁用状态。区分布局框、可见按钮边界与焦点环后，再判断哪些值可进入正式 Token。Button 的组件文档已登记当前 CSS 基线，已补入 AppKit 布局高度与配置字号，同条件的可见几何与配色对照待补。

#### 采集 AppKit 布局基准

在目标 macOS 上，从项目根目录运行。记录输出内的系统版本和构建号。

```sh
xcrun swift packages/ui/tools/native/measure-button.swift light
xcrun swift packages/ui/tools/native/measure-button.swift dark
```

工具固定使用标签 `Save` 和 AppKit `NSButton.BezelStyle.push`，输出各档 `fittingSize`、cell 绘制矩形和配置字号，单位为 pt。用 `fittingSize.height` 对照布局高度。可见轮廓、圆角、文字基线和状态配色继续用同版本设计节点或原生截图取证。

已在 macOS 27.2.1（26B131）验证采集路径。浅色与深色的 `mini / small / regular / large` 布局高度均为 16 / 20 / 24 / 28 pt。`regular` 的拟合宽度为 54 pt，配置字号为 13 pt。此样本作为 macOS 27 的首个 Button 布局基准。圆角、文字基线与状态配色仍需渲染样本。

设计节点来源见 Apple 的 [macOS 27 UI Kit](https://developer.apple.com/design/resources/#macos)。记录节点的样式、状态和尺寸档，再写入组件规格表。

构建与检查命令

```sh
pnpm tokens --check
pnpm build
pnpm typecheck
pnpm test
```

使用 `pnpm dev` 编辑 Markdown 时，保存后可看更新。使用 Vite 构建预览时，运行 `pnpm build` 后刷新页面。每次交付附本地预览、生产地址、测试结果及待确认项。若生产仍是上一版，应注明版本。

## 正式站组件发布

组件的实现、中英文文档和实时预览通过本批验收后，将组件 ID 加到 `apps/docs/src/app/component-release.ts`。Vercel 生产构建使用这份清单生成目录、搜索索引、静态页面和站点地图。本地开发与 Vercel 预览使用完整目录。采用 `VERCEL_ENV=production` 构建可在本地验证正式发布范围。

## 接下来的批次

| 批次 | 控件 | 交付重点 |
| --- | --- | --- |
| 第一批 | Button，随后 IconButton | 先完成 Button regular 原生对照并验证网站范例，再核对其余尺寸与图标按钮。 |
| 第二批 | Checkbox、Switch、Text Field、Segmented Control | 迁移现有几何与状态 Token，保留原生输入和键盘行为，为实际支持的状态建立预览。 |
| 第三批 | Sidebar、Toolbar | 核对行高、分组间距、工具栏尺寸、图标与材质，验证真实窗口示例和窄屏行为。 |
| 后续 | 其余已有控件，再按需求补齐缺失控件 | 沿用同一套开发和验收流程。缺少正式资料的规格在对应文档中标注来源与待核对项。 |

- [Desktop Tokens 规范](tokens.md)
- [组件审计](component-audit.md)
- [组件 Markdown 维护说明](../apps/docs/content/components/README.md)
- [本地预览](http://127.0.0.1:8897/)
- [正式站点](https://cgpdesktopui.com/)
