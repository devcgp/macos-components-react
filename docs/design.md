# macOS 设计规范

设计目标为 macOS 27 Desktop。Apple HIG 用于平台交互与信息架构。组件尺寸、边框与材质必须记录来源等级。

| 来源等级 | 当前应用 |
| --- | --- |
| Apple HIG Confirmed | 目录导航、键盘可达性、窗口组织和清晰焦点。 |
| macOS UI Kit Verified | 四项核心组件未直接测量官方 macOS 27 节点，当前无官方节点验收记录。 |
| AppKit 实测 | Button 的 `push` 布局尺寸来自 macOS 27.2.1，已记录系统构建号与外观。 |
| Third-party Measured | 常规 Button 与 Text Field 24px 高、6px 圆角，Checkbox 16 × 16px / 5.5px，Switch 54 × 24px。参见第三方 README。 |
| Project-defined Web Approximation | CSS 材质、窗口装饰、固定比例分栏、工具栏和文档场景。已导入色板保留来源，不作为 macOS 27 官方认证色值。 |

## 设计原则

保持内容可读、交互可预期、焦点清晰。明确区分 Apple 指南、第三方测量和项目自定义网页近似，不将网页近似称为 Apple 官方认证。

## 跨组件规则

复用语义变量与实际组件 API，保留键盘语义，区分焦点、选中和禁用状态。设计变更先在系统确认，再向下游应用；核对浅深外观和减少动态效果。

## 静态规格验收

- 交互依据 Apple HIG 和公开 API。几何依据同版本 macOS 27 设计节点，或 AppKit、SwiftUI 原生参考。记录系统版本、控件样式、尺寸档、状态、外观、背景和显示缩放。
- 分别测量布局框、可见轮廓、圆角、内边距、文字基线和图标框。原生 pt、截图物理像素和网页 CSS px 分开记录。估算值与待核对值明确标注。
- 颜色按文字、图标、填充、描边及状态映射到语义变量。在记录背景的条件下核对浅色和深色的渲染结果。
- 在组件的 Design Specifications 记录原生基准、CGP Token 或 CSS、浏览器实测值和差异。完成对照并保存测量条件后标记为已验证。

## Foundations 详细规范

具体数值与预览集中在[色彩](#/desktop/foundations/color)、[字体](#/desktop/foundations/typography)、[控件几何](#/desktop/foundations/control-geometry)、[布局](#/desktop/foundations/layout)和[材质](#/desktop/foundations/materials)。各组件精确尺寸与 API 见对应组件文档。

## 实现入口

数据、作用域和导出见 [Design Tokens](#/desktop/tokens)，AI 操作流程见 [AI Integration](#/desktop/resources/ai-integration)。按组件保存基准和浏览器对照结果，再将确认值更新到 Token。
