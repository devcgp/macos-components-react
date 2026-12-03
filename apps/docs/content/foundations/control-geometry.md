# Control Geometry

组件尺寸以 Glisse 1.0.2 为准，使用 CSS px。

## 组件尺寸

- Button、Text Field、Search Field、Select 提供 28 / 32 / 40 px，默认 40 px。
- Segmented Control、Stepper 使用相同尺寸档，默认 32 px。
- Checkbox 为 20 × 20 px，Switch 为 62 × 26 px，Slider 外框高 40 px。
- 侧栏默认宽 240 px，导航条目最小高度为 24 / 30 / 46 px。
- 工具栏尺寸按 macOS 27 Figma 节点设置：Medium 高 24 px、XL 高 36 px。菜单项最小高 32 px。

## 外观与材质

组件位于 `data-theme="desktop"` 容器中，深色通过根节点 `.dark` 切换。颜色和状态使用同一份 CSS 变量。内容采用实色，Glass 示例通过浏览器 backdrop-filter 近似并有实色回退。焦点和选中采用独立的样式。禁用控件保留原生语义，减少动态模式关闭装饰性过渡。

更多见 [Tokens](#/desktop/tokens)。

- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/)
- [Designing for macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)
- [Apple Design Resources](https://developer.apple.com/design/resources/)
- [第三方 macOS Components](https://github.com/tamnguyenvan/macos-components)
