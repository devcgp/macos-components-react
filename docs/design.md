# macOS 设计规范

设计目标为 macOS 27 Desktop。Apple HIG 用于平台交互与信息架构。网页组件使用 Glisse 1.0.2 的尺寸作为基准。尺寸、边框与材质分别记录来源。

| 来源等级 | 当前应用 |
| --- | --- |
| Glisse 1.0.2 | 有对应组件时，以该版本发布包的尺寸档和默认几何为准。 |
| Apple HIG Confirmed | 目录导航、键盘可达性、窗口组织和清晰焦点。 |
| macOS UI Kit Verified | 四项核心组件未直接测量官方 macOS 27 节点，当前无官方节点验收记录。 |
| AppKit 实测 | Button 的 `push` 布局尺寸来自 macOS 27.2.1，已记录系统构建号与外观。 |
| Third-party Measured | 既有尺寸的参考记录，用于核对迁移差异。 |
| Project-defined Web Approximation | CSS 材质、窗口装饰、固定比例分栏、工具栏和文档场景。已导入色板保留来源，不作为 macOS 27 官方认证色值。 |

## 设计原则

保持内容可读、交互可预期、焦点清晰。明确区分 Apple 指南、第三方测量和项目自定义网页近似，不将网页近似称为 Apple 官方认证。

## 跨组件规则

复用语义变量与实际组件 API，保留键盘语义，区分焦点、选中和禁用状态。设计变更先在系统确认，再向下游应用；核对浅深外观和减少动态效果。

## 组件尺寸基准

以下数值使用 CSS px，按 [Glisse 1.0.2 发布包](https://www.npmjs.com/package/glisse/v/1.0.2) 的样式和组件 API 记录。对应组件按各自的默认值与尺寸档设置。没有直接对应的组件继续使用已记录的项目规格，内容驱动的弹层按 Glisse 对应组件的布局约束验收。

| 组件 | Glisse 1.0.2 尺寸基准 |
| --- | --- |
| Button、Input（含 SearchField）、Select | `sm` 28、`md` 32、`lg` 40，默认高 40。 |
| SegmentedControl、Stepper | 使用相同的 28 / 32 / 40 尺寸档，默认高 32。 |
| Checkbox | 可见控件 20 × 20。 |
| Switch | 外框约 62 × 26。 |
| Slider | 控件外框高 40，宽度由布局决定。 |
| Sidebar | 默认桌面宽 240。菜单行最小高 30，紧凑档 24，大档 46。 |
| Toolbar | macOS 27 Figma 工具栏例外，Medium 高 24、XL 高 36。 |
| Menu | 菜单项最小高 32。 |

组件实现、CSS Token 和网站示例使用本表的尺寸。旧版尺寸参数继续作为兼容别名，由组件映射到现行尺寸档。

## 静态规格验收

- 交互依据 Apple HIG 和公开 API。网页组件几何以 Glisse 1.0.2 发布包为准。原生设计节点和 AppKit、SwiftUI 实测用于平台对照。记录来源版本、控件样式、尺寸档、状态、外观、背景和显示缩放。
- 分别测量布局框、可见轮廓、圆角、内边距、文字基线和图标框。原生 pt、截图物理像素和网页 CSS px 分开记录。估算值与待核对值明确标注。
- 颜色按文字、图标、填充、描边及状态映射到语义变量。在记录背景的条件下核对浅色和深色的渲染结果。
- 在组件的 Design Specifications 记录 Glisse 基准、适用的原生参考、CGP Token 或 CSS、浏览器实测值和差异。完成对照并保存测量条件后标记为已验证。

## Foundations 详细规范

现有实现数值与预览集中在[色彩](#/desktop/foundations/color)、[字体](#/desktop/foundations/typography)、[控件几何](#/desktop/foundations/control-geometry)、[布局](#/desktop/foundations/layout)和[材质](#/desktop/foundations/materials)。当前组件 API 见对应组件文档。

## 实现入口

数据、作用域和导出见 [Design Tokens](#/desktop/tokens)，AI 操作流程见 [AI Integration](#/desktop/resources/ai-integration)。按组件保存基准和浏览器对照结果，再将确认值更新到 Token。
