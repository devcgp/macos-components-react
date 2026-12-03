# Toolbar

## Overview

Organize navigation, view options, commands and search at the top of a window.

## Anatomy

The title and optional detail sit beside controls. Use `actions` for a shared button group, `items` for standalone controls, and `search` for the search field.

## Live Preview

Switch between Medium and XL to see the same six controls at both sizes. Navigation, view switching, the format pop-up, the pull-down menu and search operate on the sample gallery.

## Sizes

| Element | Medium | XL |
| --- | ---: | ---: |
| Standalone icon button | 24 × 24 | 36 × 36 |
| Three-button group | 72 × 24 | 100 × 36 |
| Icon button inside a group | 24 × 20 | 32 × 28 |
| Segmented control, pop-up and pull-down | 24 high | 36 high |
| Search | 130 × 24 | 130 × 36 |

Measurements are in CSS px. Search uses the example width. Segmented controls and menu triggers size to their content.

## Variants

`size="medium"` is the default. Use `size="xl"` for taller controls. Toolbar height follows the content and the rows wrap on narrow windows.

## States

The example shows selected view modes, enabled and disabled navigation controls, and the current format and search query.

## Behavior

A pop-up stores a selected value. A pull-down menu offers commands. The toolbar wraps controls when the available width changes.

## Accessibility

Use accessible names for icon buttons, labels for form controls, and a group label for related actions. Controls retain their own keyboard behavior and focus indicators.

## API Reference

`title`, `detail`, `size`, `filters`, `actions`, `items`, `search`, `filtersLabel`, `actionsLabel`.

## Code Example

```tsx
import { Toolbar, Button } from "@cgpdesktopui/ui"
import "@cgpdesktopui/ui/styles.css"

export function Example() {
  return (
    <div data-theme="desktop">
      <Toolbar title="Photos" detail="3 photos" actions={<Button>Import</Button>} />
    </div>
  )
}
```

## Design Specifications

Geometry comes from the Medium and XL variants in the [macOS 27 Figma toolbar element set](https://www.figma.com/design/BucGaRfynyqMfWZOvgA5KE/macOS-27--Community-?node-id=121-21422). CGP colors and materials provide the web appearance.

## References

[Apple HIG · Toolbar](https://developer.apple.com/design/human-interface-guidelines/toolbars)

[Apple HIG · Toolbar](https://developer.apple.com/design/human-interface-guidelines/toolbars)
