# Window

## Overview

Window 在网页中提供一个带名称的桌面窗口区域，用来组织同一任务的控件和内容。

## Anatomy

标题栏包含窗口名称、装饰性的红黄绿标记和可选操作。工具栏位于内容区上方，页脚可显示状态信息。

## Live Preview

## Sizes

窗口默认占满父容器。给 Window 设置高度后，内容区可独立滚动，标题栏、工具栏和页脚仍留在可见区域。

## Variants

Window 可以独立使用，也可以与 Toolbar、Sidebar、SplitView 和 InspectorPanel 组合。

## States

预览支持收起侧栏、切换目录和查看文件详情。交互状态由调用方管理。

## Behavior

Window 随页面布局。关闭、最小化、拖动和调整系统窗口大小属于操作系统的职责。

## Accessibility

窗口以标题作为区域的默认可访问名称，可用 `aria-label` 或 `aria-labelledby` 指定名称。红黄绿标记仅用于装饰。工具栏与标题栏操作由各自控件提供可访问名称和键盘交互。

## API Reference

| 属性 | 类型 | 用途 |
| --- | --- | --- |
| `title` | `string` | 可见标题及默认可访问名称 |
| `titleActions` | `ReactNode` | 可选的标题栏操作 |
| `toolbar` | `ReactNode` | 可选的工具栏 |
| `footer` | `ReactNode` | 可选的状态或页脚内容 |
| `children` | `ReactNode` | 窗口内容 |

Window 还接受 `className`、`style` 等标准 section 属性。

## Code Example

```tsx
import { Toolbar, Window } from "@cgpdesktopui/ui"
import "@cgpdesktopui/ui/styles.css"

export function Example() {
  return (
    <div data-theme="desktop">
      <Window title="照片图库" toolbar={<Toolbar title="所有照片"/>} footer="2 张照片">
        图库
      </Window>
    </div>
  )
}
```

## Design Specifications

窗口圆角由 `--desktop-window-radius` 提供。当前网页 Token 为 16 CSS px，Apple UI Kit 的对应节点尺寸有待核对。

[设计规范与来源](/downloads/design.md)

## References

[Apple HIG · Window](https://developer.apple.com/design/human-interface-guidelines/windows)
