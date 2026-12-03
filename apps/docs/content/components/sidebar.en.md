# Sidebar

> Project: macOS Components for React\
> Component: `Sidebar`
> Route: `#/desktop/sidebar`\
> Source: `packages/ui/src/components/sidebar.tsx`\
> Styles: `packages/ui/src/styles/desktop-tokens.css`\
> Note: “Implemented” describes the inspected code. “Suggested improvements” are not public APIs.

## Overview

Use Sidebar to navigate grouped collections, folders, or settings categories. The app provides the current selection and handles navigation.

Use `rowSize="sm"` or `rowSize="lg"` for 24 or 46 px minimum rows. The default is 30 px. Use `density="compact"`, `"regular"`, or `"spacious"` for Paper row heights of 24, 32, or 36 px.

## Anatomy

The current implementation renders:

1. **Navigation (`nav.desktop-sidebar`)** — navigation region whose accessible name is set by the optional `label` prop.
2. **Group (`.desktop-sidebar-group`)** — container for one group.
3. **Group Heading (`button.desktop-sidebar-heading`)** — expands/collapses the group and exposes `aria-expanded`.
4. **Disclosure Chevron** — decorative Font Awesome `faChevronRight` rotated by 90° when expanded.
5. **Item List (`ul > li`)** — present while the group is expanded.
6. **Navigation Item (`button.desktop-sidebar-row`)** — calls `onSelect(item.id)` on activation.
7. **Optional Icon (`.desktop-sidebar-icon`)** — optional decorative `ReactNode` under `aria-hidden`.
8. **Item Label (`.desktop-sidebar-label`)** — title with ellipsis truncation.
9. **Current Selection** — `aria-current="true"` when `item.id === selected`.

Search, resizable panels, context menus, nested groups, and a global collapsed-sidebar mode are **not implemented**.

## Live Preview

The documentation site's React renderer inserts real interactive examples into this section. Do not embed executable JSX in Markdown. Every card must provide independent **Preview / Code** and **Light / Dark** tabs, plus working TSX code copying.

| Card | Preview content | Interaction |
| --- | --- | --- |
| **Sidebar Navigation** | Notes window, Favorites / Folders groups, and icons | Selecting a row updates the highlighted item and collection output |
| **Sidebar Groups** | At least two independently expandable groups | Group headers toggle expansion and `aria-expanded` and `aria-controls` |
| **Sidebar States** | Current, Hover, Pressed, Focus, Expanded, Collapsed | Verify states through real mouse/keyboard interactions; no invented disabled state |
| **Sidebar in Window** | Sidebar alongside a content panel | Card-local theme switching and narrow layout checks; no fake responsive API |
| **Sidebar Densities** | Compact, regular, and spacious Paper variants | Selection and group expansion stay in sync across previews |

The content panel/window wrapper belongs to the **example**, not to the Sidebar API. Do not invent `size`, `variant`, `collapsedWidth`, or `resizable` props.

## Sizes

`Sidebar` has **no `size` prop**. These are current CSS layout values, not selectable size variants.

| Metric | Current value | Source |
| --- | --- | --- |
| Default sidebar-width token | `240px` | `--desktop-sidebar-width`, consumed by a parent layout |
| Minimum navigation row height | `30px` | `--desktop-sidebar-row-height` |
| Row border radius | `8px` | `--desktop-sidebar-row-radius` |
| Sidebar and row horizontal inset | `8px` | `--desktop-sidebar-inset` |
| Gap between groups | `14px` | `--desktop-sidebar-group-gap` |
| Icon column width | `18px` | `--desktop-sidebar-icon-size` |
| Group heading minimum height | `24px` | `--desktop-sidebar-heading-height` |
| Gap between menu rows | `2px` | `--desktop-sidebar-item-gap` |

The parent layout uses `--desktop-sidebar-width` as its 240px reference and limits it to available space. The window example wraps the content when necessary.

## Variants

There is **no `variant` prop**. Content configurations such as with/without icons or one/multiple groups are examples, not API variants. Light and Dark are theme modes, not Sidebar variants.

## States

| State | Current behavior | Notes |
| --- | --- | --- |
| Default | Unselected row | Normal styling |
| Hover | `.desktop-sidebar-row:hover` | `--desktop-fills-tertiary` |
| Pressed | `.desktop-sidebar-row:active` | `--desktop-fills-primary` |
| Focus | `.desktop-sidebar-row:focus-visible` | `2px` accent outline, `-2px` offset |
| Current / Selected | `aria-current="true"` | Parent-provided `selected`; `--desktop-selection` |
| Expanded | `aria-expanded="true"` | Group children are rendered; chevron rotates |
| Collapsed | `aria-expanded="false"` | Group children are not rendered |
| Disabled | **Not implemented / N/A** | No disabled-item API |
| Loading | **Not implemented / N/A** | No loading API |

Hover, Pressed, and Focus should be verified using genuine interactions rather than fabricated previews.

## Behavior

- **Select an item:** activating a row calls `onSelect(item.id)`. The parent updates `selected`; the component does not navigate on its own.
- **Toggle a group:** activating a heading calls `onToggle(group.id)`. The parent maintains the `collapsed: string[]` array.
- **Initial state:** both `selected` and `collapsed` are required; there is no built-in default selection or uncontrolled mode.
- **Keyboard:** headings and items are native `button type="button"` elements with Tab navigation and Enter/Space activation. Arrow-key tree navigation and roving tabindex are not provided.
- **Icons:** the optional icon node is treated as decorative (`aria-hidden`).
- **Identifiers:** callers should supply stable group IDs and navigation-wide unique item IDs.

## Accessibility

**Currently implemented:**

- Semantic `nav`, `button`, `ul`, and `li` elements.
- `aria-expanded` on group headings and `aria-current="true"` on the selected row.
- Decorative chevrons/icons hidden from assistive technologies.
- Native Tab, Enter, and Space button behavior; `:focus-visible` outline.
- Supply `label` to localize the navigation landmark. English examples provide an English name.
- `aria-current="true"` is the exact current value; `aria-current="page"` may be evaluated for page navigation but is not currently emitted.

## API Reference

Verified against `packages/ui/src/components/sidebar.tsx`. The five controlled props are required; the navigation `label` is optional.

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | No | Accessible navigation name. Defaults to the existing Chinese gallery label. |
| `groups` | `SidebarGroup[]` | Yes | Rendered groups and items |
| `selected` | `string` | Yes | Currently selected item ID |
| `collapsed` | `string[]` | Yes | IDs of collapsed groups |
| `onSelect` | `(id: string) => void` | Yes | Invoked when an item is activated |
| `onToggle` | `(id: string) => void` | Yes | Invoked when a heading is activated |

Internal (not separately exported) data shapes:

```ts
type SidebarItem = {
  id: string
  label: string
  icon?: React.ReactNode
}

type SidebarGroup = {
  id: string
  label: string
  items: SidebarItem[]
}
```

**Not supported as public props:** `size`, `variant`, `defaultSelected`, `defaultCollapsed`, `disabled`, `ariaLabel`, `resizable`, `onResize`, `children`, `className`, and `ref`. Do not use them in copyable examples.

## Code Example

A controlled example using the current public API. The data and companion content belong to the caller.

```tsx
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFileLines, faFolder, faStar, faTrashCan } from '@fortawesome/free-regular-svg-icons'
import { Sidebar, Window } from '@cgpdesktopui/ui'
import '@cgpdesktopui/ui/styles.css'

export const navigationLabels = {
  title: "Notes",
  navigation: "Notes library",
  favorites: "Favorites",
  starred: "Starred",
  all: "All Notes",
  folders: "Folders",
  work: "Work",
  personal: "Personal",
  deleted: "Recently Deleted",
  current: "Selected collection",
}

export function SidebarNavigation({ labels = navigationLabels }: { labels?: typeof navigationLabels } = {}) {
  const [selected, setSelected] = useState('starred')
  const [collapsed, setCollapsed] = useState<string[]>([])
  const groups = [
    { id: 'favorites', label: labels.favorites, items: [
      { id: 'starred', label: labels.starred, icon: <FontAwesomeIcon icon={faStar}/> },
      { id: 'all', label: labels.all, icon: <FontAwesomeIcon icon={faFileLines}/> },
    ] },
    { id: 'folders', label: labels.folders, items: [
      { id: 'work', label: labels.work, icon: <FontAwesomeIcon icon={faFolder}/> },
      { id: 'personal', label: labels.personal, icon: <FontAwesomeIcon icon={faFolder}/> },
      { id: 'deleted', label: labels.deleted, icon: <FontAwesomeIcon icon={faTrashCan}/> },
    ] },
  ]
  const current = groups.flatMap(group => group.items).find(item => item.id === selected)?.label

  return (
    <div data-theme="desktop" style={{ width: '100%', minWidth: 0 }}>
      <Window title={labels.title}>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          <div style={{ flex: '0 0 var(--desktop-sidebar-width)', maxWidth: '100%',
            background: 'var(--desktop-sidebar-surface)' }}>
            <Sidebar label={labels.navigation} groups={groups} selected={selected} collapsed={collapsed} onSelect={setSelected}
              onToggle={id => setCollapsed(previous => previous.includes(id) ? previous.filter(group => group !== id) : [...previous, id])}/>
          </div>
          <div style={{ flex: '1 1 calc(var(--desktop-sidebar-width) / 2)', minWidth: 0,
            padding: 'calc(var(--desktop-gap) * 2)', overflowWrap: 'anywhere' }}>
            <output>{labels.current}: {current}</output>
          </div>
        </div>
      </Window>
    </div>
  )
}
```

The example uses Window to compose the Notes title bar, sidebar, and selection output. Its width uses `--desktop-sidebar-width` with a container limit. Icons use the existing Font Awesome dependencies.

## Design Specifications

**Geometry**

- Indentation, row height, radius, and group gap use `--desktop-sidebar-inset`, `--desktop-sidebar-row-height`, `--desktop-sidebar-row-radius`, and `--desktop-sidebar-group-gap`.
- The parent layout controls width; `--desktop-sidebar-width` is the default window-layout reference.

**Typography**

- Body labels use `--desktop-font` and `--desktop-body`.
- Group headings use `--desktop-caption`, weight `600`.

**Color**

- Text: `--desktop-label`; secondary headings: `--desktop-text-secondary`.
- Sidebar surface: `--desktop-sidebar-surface`; divider: `--desktop-separator`.
- Icons/focus: `--desktop-accent`; current item: `--desktop-selection`.
- Unselected rows use `--desktop-fills-tertiary` on hover and `--desktop-fills-primary` when pressed. The current row keeps `--desktop-selection` in both states.

**Material / Theme**

- The root `.dark` class controls the site appearance. Cards use `data-theme="desktop"` and `data-appearance` for local appearance while keeping selection and group state.
- `--desktop-sidebar-surface` uses Vibrant Fills semantic colors. This is a web approximation, not an Apple-certified native material specification.

### Native comparison · AppKit source list

The macOS 27.2.1 (26B131) sample uses `NSTableView.Style.sourceList` with a group heading and two navigation rows. `rect(ofRow:)` reports a **19 pt** group heading and **24 pt** navigation rows in both appearances, including the selected row. CGP uses corresponding minimum heights of 24 and 30 CSS px.

Selection outline and colors, icon size, indentation, corner radius, and group spacing are pending rendered comparison. Measurements can be reproduced with `xcrun swift packages/ui/tools/native/measure-sidebar.swift light` or `dark` from the repository root.

## References

- [Apple HIG · Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)
- [AppKit · NSTableView.Style.sourceList](https://developer.apple.com/documentation/appkit/nstableview/style-swift.enum/sourcelist)
- [Designing for macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)
- [Apple Design Resources](https://developer.apple.com/design/resources/)
- [Third-party macOS Components reference](https://github.com/tamnguyenvan/macos-components)
- Source: `packages/ui/src/components/sidebar.tsx`
- Styles: `packages/ui/src/styles/desktop-tokens.css`
- Project documents: `docs/design.md`, `docs/tokens.md`

> Maintenance rule: update this file and its Chinese counterpart only after new APIs or behaviors (such as keyboard arrow navigation or sidebar resizing) have been implemented and verified.
