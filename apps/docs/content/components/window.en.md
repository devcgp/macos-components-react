# Window

## Overview

Window groups related controls and content in a named desktop-style region on the web.

## Anatomy

The title bar contains the window title, decorative traffic lights, and optional title actions. An optional toolbar sits above the content. An optional footer sits below it.

## Live Preview

## Sizes

The default width follows the parent. Set a height on Window to make the body scroll while the title bar, toolbar and footer stay in view.

## Variants

Use Window by itself or compose it with Toolbar, Sidebar, SplitView and InspectorPanel.

## States

The example can hide the sidebar, change collections and open file details. The calling view owns those states.

## Behavior

The Window is rendered in page flow. Closing, minimizing, dragging and resizing system windows are outside its API.

## Accessibility

The window is a region named by its title. Use `aria-label` or `aria-labelledby` for an alternate accessible name. Traffic lights are decorative. Toolbar and title actions use their own accessible labels and keyboard behavior.

## API Reference

| Prop | Type | Purpose |
| --- | --- | --- |
| `title` | `string` | Visible title and default accessible name |
| `titleActions` | `ReactNode` | Optional title-bar actions |
| `toolbar` | `ReactNode` | Optional toolbar |
| `footer` | `ReactNode` | Optional status or footer content |
| `children` | `ReactNode` | Content body |

Window also accepts standard section attributes, including `className` and `style`.

## Code Example

```tsx
import { Toolbar, Window } from "@cgpdesktopui/ui"
import "@cgpdesktopui/ui/styles.css"

export function Example() {
  return (
    <div data-theme="desktop">
      <Window title="Photo Library" toolbar={<Toolbar title="All Photos"/>} footer="2 photos">
        Library
      </Window>
    </div>
  )
}
```

## Design Specifications

The window radius uses `--desktop-window-radius`. The current web token is 16 CSS px. Geometry from the corresponding Apple UI Kit node remains to be verified.

[Design guide and sources](/downloads/design.en.md)

## References

[Apple HIG · Window](https://developer.apple.com/design/human-interface-guidelines/windows)
