# Icon Button

## Overview

Represent a short action with an icon.

## Anatomy

Square button and icon.

## Live Preview

## Sizes

Small, Medium, and Large are 28, 32, and 40 px square. Large is the default.

## Variants

Shares Button sizes and states.

## States

Shares Button sizes and states.

## Behavior

Enter or Space activates the button.

## Accessibility

Enter or Space activates the button.

## API Reference

Button props and a required label.

## Code Example

```tsx
import { IconButton } from "@cgpdesktopui/ui"
import "@cgpdesktopui/ui/styles.css"

export function Example() {
  return (
    <div data-theme="desktop">
      <IconButton label="Refresh">↻</IconButton>
    </div>
  )
}
```

## Design Specifications

Small, Medium, and Large are 28, 32, and 40 px square. Large is the default.

These values describe the web implementation. Verification against official nodes and individual states is pending.

[Design guide and sources](/downloads/design.en.md)

## References

[Apple HIG · Icon Button](https://developer.apple.com/design/human-interface-guidelines/buttons)
