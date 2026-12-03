# Toolbar

## Overview

在窗口顶部组织导航、视图切换、命令与搜索。

## Anatomy

标题和辅助信息位于控件旁边。用 `actions` 放入共用底板的按钮组，`items` 放入独立控件，`search` 放入搜索框。

## Live Preview

切换 Medium 和 XL，可查看同一组工具栏控件的两档尺寸。导航、视图切换、格式选择、下拉命令和搜索都作用于示例图库。

## Sizes

| 元素 | Medium | XL |
| --- | ---: | ---: |
| 独立图标按钮 | 24 × 24 | 36 × 36 |
| 三按钮组 | 72 × 24 | 100 × 36 |
| 按钮组内单项 | 24 × 20 | 32 × 28 |
| 分段控件、弹出选择、下拉命令 | 高 24 | 高 36 |
| 搜索框 | 130 × 24 | 130 × 36 |

上表以 CSS px 表示。搜索框采用示例宽度，分段控件与菜单触发器按内容计算宽度。

## Variants

默认使用 `size="medium"`。需要更高的控件时使用 `size="xl"`。工具栏总高随内容变化，窄窗口允许换行。

## States

预览展示视图选中状态、导航按钮的启用和禁用，以及当前的格式和搜索条件。

## Behavior

弹出选择保留当前值，下拉菜单提供命令。可用宽度变化时，工具栏控件随布局换行。

## Accessibility

为图标按钮和表单控件提供可访问名称，为相关操作提供分组标签。各控件保留自己的键盘交互与焦点提示。

## API Reference

`title`、`detail`、`size`、`filters`、`actions`、`items`、`search`、`filtersLabel`、`actionsLabel`。

## Code Example

```tsx
import { Toolbar, Button } from "@cgpdesktopui/ui"
import "@cgpdesktopui/ui/styles.css"

export function Example() {
  return (
    <div data-theme="desktop">
      <Toolbar title="照片" detail="3 张照片" actions={<Button>导入</Button>} />
    </div>
  )
}
```

## Design Specifications

尺寸来自 [macOS 27 Figma 工具栏元素](https://www.figma.com/design/BucGaRfynyqMfWZOvgA5KE/macOS-27--Community-?node-id=121-21422)中的 Medium 与 XL 节点。网页外观使用 CGP 的颜色和材质。

## References

[Apple HIG · Toolbar](https://developer.apple.com/design/human-interface-guidelines/toolbars)

[Apple HIG · Toolbar](https://developer.apple.com/design/human-interface-guidelines/toolbars)
