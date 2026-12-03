# Stepper

## Overview

逐步调整数值。

`size` 支持 `sm`、`md` 和 `lg`（28 / 32 / 40 px），默认 `md`。

## Anatomy

增加、减少按钮与可选数值。

## Live Preview

## Sizes

高 24px，三种布局 20 / 62 / 66px 宽。

## Variants

none、inside、outside。

## States

none、inside、outside。

## Behavior

到达边界时停用对应按钮。

## Accessibility

到达边界时停用对应按钮。

## API Reference

label、value、min、max、variant、onChange、incrementLabel、decrementLabel。

## Code Example

```tsx
import { useState } from "react"
import { Stepper } from "@cgpdesktopui/ui"
import "@cgpdesktopui/ui/styles.css"

export function Example() {
  const [quantity, setQuantity] = useState(3)
  return (
    <div data-theme="desktop">
      <Stepper label="数量" value={quantity} min={1} max={10} onChange={setQuantity} />
    </div>
  )
}
```

## Design Specifications

高 24px，三种布局 20 / 62 / 66px 宽。

当前为网页实现规格，官方节点与各状态参数仍待逐项核对。

[设计规范与来源](/downloads/design.md)

## References

[Apple HIG · Stepper](https://developer.apple.com/design/human-interface-guidelines/steppers)
