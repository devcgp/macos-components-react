import type { ReactNode } from 'react'

export function Toolbar({ title, detail, filters, actions, items, search, size = "medium", filtersLabel = "筛选", actionsLabel = "显示操作" }: {
  filtersLabel?: string
  actionsLabel?: string
  title: string
  detail?: ReactNode
  filters?: ReactNode
  actions?: ReactNode
  search?: ReactNode
  items?: ReactNode
  size?: "medium" | "xl"
}) {
  return <header className="desktop-toolbar" data-toolbar-size={size}>
    <div className="desktop-toolbar-title"><strong>{title}</strong>{detail && <small>{detail}</small>}</div>
    <div className="desktop-toolbar-controls">
      {filters && <div className="desktop-toolbar-group" role="group" aria-label={filtersLabel}>{filters}</div>}
      {actions && <div className="desktop-toolbar-group desktop-toolbar-action-group" role="group" aria-label={actionsLabel}>{actions}</div>}
      {items}
      {search}
    </div>
  </header>
}
