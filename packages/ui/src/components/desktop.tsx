import type { ComponentProps, ReactNode } from 'react'

export function TrafficLights() {
  return <span className="desktop-traffic-lights" aria-hidden="true"><i/><i/><i/></span>
}

export function TitleBar({ title, actions }: { title: string; actions?: ReactNode }) {
  return <div className="desktop-title-bar">
    <TrafficLights/>
    <strong className="desktop-title-bar-title">{title}</strong>
    {actions != null && <div className="desktop-title-bar-actions">{actions}</div>}
  </div>
}

type WindowProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: string
  titleActions?: ReactNode
  toolbar?: ReactNode
  footer?: ReactNode
}

export function Window({
  title, titleActions, toolbar, footer, children, className = '', 'aria-label': label = title, ...props
}: WindowProps) {
  return <section {...props} className={`desktop-window ${className}`} aria-label={label}>
    <TitleBar title={title} actions={titleActions}/>
    {toolbar}
    <div className="desktop-window-body">{children}</div>
    {footer != null && <footer className="desktop-window-footer">{footer}</footer>}
  </section>
}

export function SplitView({ leading, children }: { leading?: ReactNode; children: ReactNode }) {
  return <div className="desktop-split-view" data-has-leading={!!leading}>
    {leading && <div className="desktop-split-leading">{leading}</div>}
    <div className="desktop-split-content">{children}</div>
  </div>
}

export function InspectorPanel({ title, children }: { title: string; children: ReactNode }) {
  return <aside className="desktop-inspector" aria-label={title}><strong>{title}</strong><div>{children}</div></aside>
}

export function SettingsGroup({ title, children }: { title: string; children: ReactNode }) {
  return <fieldset className="desktop-settings"><legend>{title}</legend>{children}</fieldset>
}

export function Table({ caption, columns, rows }: {
  caption: string
  columns: { id: string; label: string }[]
  rows: { id: string; cells: Record<string, ReactNode> }[]
}) {
  return <div className="desktop-table-wrap"><table className="desktop-table">
    <caption>{caption}</caption>
    <thead><tr>{columns.map(column => <th key={column.id} scope="col">{column.label}</th>)}</tr></thead>
    <tbody>{rows.map(row => <tr key={row.id}>{columns.map(column => <td key={column.id}>{row.cells[column.id]}</td>)}</tr>)}</tbody>
  </table></div>
}

export function List({ className = '', ...props }: ComponentProps<'ul'>) {
  return <ul {...props} className={`desktop-list ${className}`}/>
}
