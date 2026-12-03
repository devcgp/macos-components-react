# Sidebar

> 项目：macOS Components for React\
> 组件：`Sidebar`
> 页面路由：`#/desktop/sidebar`\
> 源文件：`packages/ui/src/components/sidebar.tsx`\
> 设计源：`packages/ui/src/styles/desktop-tokens.css`\
> 说明：以下“已实现”根据当前仓库源码；“建议改进”不是现有 API。

## Overview

Sidebar 用于切换分组导航中的收藏集、文件夹或设置类别。应用提供当前选中项并处理导航。

用 `rowSize="sm"` 或 `rowSize="lg"` 选择最小高 24 或 46 px 的条目，默认 30 px。 使用 `density="compact"`、`"regular"` 或 `"spacious"` 可分别应用 24、32 或 36 px 的 Paper 行高。

## Anatomy

当前组件的真实结构：

1. **Navigation (`nav.desktop-sidebar`)**：侧边栏导航容器，通过可选的 `label` 设置可访问名称，默认“图库目录”。
2. **Group (`.desktop-sidebar-group`)**：一组项目。
3. **Group Heading (`button.desktop-sidebar-heading`)**：点击展开/折叠，对应 `aria-expanded`。
4. **Disclosure Chevron**：Font Awesome `faChevronRight` 箭头；展开时旋转 90°，装饰性 `aria-hidden`。
5. **Item List (`ul > li`)**：分组展开时渲染。
6. **Navigation Item (`button.desktop-sidebar-row`)**：点击触发 `onSelect(item.id)`。
7. **Optional Icon (`.desktop-sidebar-icon`)**：可选 `ReactNode`，仅作为装饰性图标（`aria-hidden`）。
8. **Item Label (`.desktop-sidebar-label`)**：条目标题，宽度不足时省略号截断。
9. **Current Selection**：当 `item.id === selected` 时，设置 `aria-current="true"` 和选中背景。

当前没有搜索、拖动调整宽度、右键菜单、嵌套子分组或全局收起 Sidebar 的内置功能。

## Live Preview

由文档网站的 React 组件自动插入，不在 Markdown 中直接运行 JSX。每张卡片均使用真实 `Sidebar`，具备 **Preview / Code**、**Light / Dark** 两组互不干扰的 Tab，以及可复制的 React + TypeScript 示例。代码应能重现当前 Preview 体验。

五张卡片涵盖窗口导航、分组、交互状态和条目密度。

| 卡片 | Preview 目标 | 核心交互 |
| --- | --- | --- |
| **Sidebar Navigation** | Notes 窗口、Favorites / Folders 分组与图标 | 点击条目切换当前项；右侧显示所选集合 |
| **Sidebar Groups** | 两个以上分组，呈现展开与折叠 | 点击组标题独立展开/折叠；显示箭头与 `aria-expanded` 和 `aria-controls` |
| **Sidebar States** | Current / Hover / Pressed / Focus / Expanded / Collapsed | 通过真实鼠标与键盘操作检查；不能假装存在独立 `disabled` 状态 |
| **Sidebar in Window** | Sidebar 与窗口内容并排，观察尺寸与适配 | 独立主题切换；窄宽度下验证现有容器布局，不添加虚构响应式 API |
| **Sidebar Densities** | Paper 的紧凑、标准与宽松密度 | 三种预览同步选中项和折叠状态 |

**约束：**不为 Sidebar 添加虚构的 `size`、`variant`、`collapsedWidth`、`resizable` 等 Props。Preview 中的窗口和右侧内容只是**示例组合**，不是 Sidebar 内置元素。

## Sizes

当前 `Sidebar` **没有 `size` Prop**。下列值属于项目 CSS 布局规范，不是可选择的组件 Size Variant。

| 项目 | 当前值 | 来源 |
| --- | --- | --- |
| 默认侧栏宽度 Token | `240px` | `--desktop-sidebar-width`，由父窗口布局使用 |
| 导航项目最小行高 | `30px` | `--desktop-sidebar-row-height` |
| 导航行圆角 | `8px` | `--desktop-sidebar-row-radius` |
| 侧栏内容内边距 / 行水平内边距 | `10px` / `8px` | `--desktop-sidebar-content-padding` / `--desktop-sidebar-inset` |
| 分组间距 | `14px` | `--desktop-sidebar-group-gap` |
| 图标占位宽度 | `18px` | `--desktop-sidebar-icon-size` |
| 分组标题最小高度 | `24px` | `--desktop-sidebar-heading-height` |
| 项目间距 | `2px` | `--desktop-sidebar-item-gap` |

`240px` 是父窗口的默认参考宽度。示例以 Token 设定宽度并限制为容器可用宽度；窗口卡片空间不足时允许内容换行。

## Variants

目前 **没有 `variant` Prop**。展示差异来自内容结构与主题，而非公开变体 API：带图标 / 不带图标、单组 / 多组、Light / Dark（主题切换）。不得将这些内容示例当作新的组件变体。

## States

| 状态 | 已实现方式 | 说明 |
| --- | --- | --- |
| Default | 默认导航条目 | 未选中时显示正常外观 |
| Hover | `.desktop-sidebar-row:hover` | 使用 `--desktop-fills-tertiary` |
| Pressed | `.desktop-sidebar-row:active` | 使用 `--desktop-fills-primary` |
| Focus | `.desktop-sidebar-row:focus-visible` | `2px` 强调色焦点描边，偏移 `-2px` |
| Current / Selected | `aria-current="true"` | 由 `selected` 匹配项目 ID 决定，使用 `--desktop-selection` |
| Expanded | `aria-expanded="true"` | 分组内容显示，箭头旋转 |
| Collapsed | `aria-expanded="false"` | 分组内容不渲染 |
| Disabled | **未实现 / N/A** | 当前没有 `disabled` Prop 或禁用项目数据结构 |
| Loading | **未实现 / N/A** | 当前无载入状态 |

Hover、Pressed、Focus 为交互伪类；在 Live Preview 中优先通过真实操作验证，而非展示无法触发的假状态。

## Behavior

- **选择项目**：点击项目按钮调用 `onSelect(item.id)`；父组件更新 `selected` 后视觉选中项改变。`Sidebar` 本身不执行页面跳转。
- **折叠分组**：点击组标题调用 `onToggle(group.id)`；父组件更新 `collapsed: string[]` 后展开/隐藏该分组条目。
- **默认状态**：由调用方提供 `selected` 和 `collapsed`；内部没有自动默认选择或独立状态。
- **键盘**：项目与组标题均为原生 `<button type="button">`，可通过 Tab 导航、Enter/Space 激活。没有树控件模式的上下方向键管理或 roving tabindex。
- **图标**：可选 `ReactNode`；应当传入装饰性图标，真实容器会 `aria-hidden`。
- **同名/冲突 ID**：调用方应保证每个组及条目的 ID 稳定，条目在导航内唯一，以便 `selected` 正确匹配。

## Accessibility

**当前实现：**

- 使用语义化 `nav`、`button`、`ul`、`li`。
- 组标题提供 `aria-expanded`；选中项目提供 `aria-current="true"`。
- Chevron 和项目装饰图标通过 `aria-hidden` 隐藏。
- 原生按钮支持 Tab、Enter 和 Space；焦点样式通过 `:focus-visible` 呈现。
- 通过 `label` 设置导航名称；英文页面使用对应英文名称。
- **注意：**`aria-current="true"` 标识当前项；若未来确定是页面导航，可评估 `aria-current="page"`，但当前代码不是此值。

## API Reference

来自 `packages/ui/src/components/sidebar.tsx`。五个受控参数必填，导航名称 `label` 可选：

| Prop | Type | Required | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | No | 可访问导航名称，默认“图库目录” |
| `groups` | `SidebarGroup[]` | Yes | 渲染分组与项目 |
| `selected` | `string` | Yes | 当前项目 ID |
| `collapsed` | `string[]` | Yes | 已折叠的分组 ID 列表 |
| `onSelect` | `(id: string) => void` | Yes | 选择导航项时调用 |
| `onToggle` | `(id: string) => void` | Yes | 点击分组标题时调用 |

结构类型（当前在模块内部定义，**未单独 export**）：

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

**不支持的公开 API：**`size`、`variant`、`defaultSelected`、`defaultCollapsed`、`disabled`、`ariaLabel`、`resizable`、`onResize`、`children`、`className`、`ref`。不能在用法示例中使用。

## Code Example

以下为可在现有组件包环境使用的受控示例（示例数据及右侧内容由调用方提供）：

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

示例使用 Window 组件组合 Notes 标题栏、侧栏与所选集合。宽度引用 `--desktop-sidebar-width` 并限制在容器内；图标使用项目已有的 Font Awesome。

## Design Specifications

**Geometry**

- 侧栏内缩 `--desktop-sidebar-inset`；行高 `--desktop-sidebar-row-height`；圆角 `--desktop-sidebar-row-radius`；组间距 `--desktop-sidebar-group-gap`。
- 默认窗口侧栏宽度由 `--desktop-sidebar-width` 和父布局控制。

**Typography**

- 主要文字使用 `--desktop-font`、`--desktop-body`；分组标题使用 `--desktop-caption`，字重 600。

**Color**

- 文字 `--desktop-label`；次要组标题 `--desktop-text-secondary`。
- 侧栏表面 `--desktop-sidebar-surface`；分隔线 `--desktop-separator`。
- 图标与焦点 `--desktop-accent`；当前项 `--desktop-selection`。
- 未选中行 Hover 使用 `--desktop-fills-tertiary`，Pressed 使用 `--desktop-fills-primary`。当前项在悬停和按下时保留 `--desktop-selection`。

**Material / Theme**

- 全站外观由根元素的 `.dark` 设置。卡片使用 `data-theme="desktop"` 与 `data-appearance` 独立切换主题，保留选中与折叠状态。
- `--desktop-sidebar-surface` 使用 Vibrant Fills 语义色；此处为 Web 实现，不应宣传为 Apple 官方原生材质参数。

### 原生对照 · AppKit 来源列表

macOS 27.2.1（26B131）样本使用 `NSTableView.Style.sourceList`，包含一个分组标题与两个导航项。浅色和深色下，`rect(ofRow:)` 测得标题行 **19 pt**、导航行 **24 pt**，选中行同为 24 pt。CGP 对应的最小高度为 24 和 30 CSS px。

选中态轮廓与配色、图标尺寸、缩进、圆角和分组间距仍待渲染对照。在项目根目录运行 `xcrun swift packages/ui/tools/native/measure-sidebar.swift light` 或传入 `dark` 可复测行高。

## References

- [Apple HIG · Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)
- [AppKit · NSTableView.Style.sourceList](https://developer.apple.com/documentation/appkit/nstableview/style-swift.enum/sourcelist)
- [Designing for macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)
- [Apple Design Resources](https://developer.apple.com/design/resources/)
- [第三方 macOS Components 参考](https://github.com/tamnguyenvan/macos-components)
- 项目源码：`packages/ui/src/components/sidebar.tsx`
- 项目样式：`packages/ui/src/styles/desktop-tokens.css`
- 项目规范：`docs/design.md`、`docs/tokens.md`

> 文档维护原则：任何新增 API（如键盘方向键支持或可调整侧栏宽度）应在源码实现、类型检查和交互测试通过后，再更新本文件与英文版。
