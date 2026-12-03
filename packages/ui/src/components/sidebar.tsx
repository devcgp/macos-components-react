import type { ControlSize } from './button'
import { useId, type ReactNode } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronRight } from '@fortawesome/free-solid-svg-icons'

type SidebarItem = { id: string; label: string; icon?: ReactNode }
type SidebarGroup = { id: string; label?: string; items: SidebarItem[] }

export type SidebarDensity = 'compact' | 'regular' | 'spacious'

export function Sidebar({ groups, selected, collapsed, onSelect, onToggle, label = "图库目录", rowSize, density }: {
  label?: string
  density?: SidebarDensity
  rowSize?: Exclude<ControlSize, 'md'>
  groups: SidebarGroup[]
  selected: string
  collapsed: string[]
  onSelect: (id: string) => void
  onToggle: (id: string) => void
}) {
  const sidebarId = useId()

  return <nav className="desktop-sidebar" aria-label={label} data-density={density}>
    {groups.map((group, index) => {
      const expanded = !group.label || !collapsed.includes(group.id)
      const listId = `${sidebarId}-group-${index}`
      return <div key={group.id} className="desktop-sidebar-group">
        {group.label && <button
          type="button"
          className="desktop-sidebar-heading"
          aria-controls={listId}
          aria-expanded={expanded}
          onClick={() => onToggle(group.id)}
        >
          <span className="desktop-sidebar-label">{group.label}</span>
          <FontAwesomeIcon icon={faChevronRight} aria-hidden="true"/>
        </button>}
        <ul id={listId} className="desktop-sidebar-menu" hidden={!expanded}>
          {expanded && group.items.map(item => <li key={item.id}>
            <button
              type="button"
              className="desktop-sidebar-row"
              data-size={density ? undefined : rowSize}
              aria-current={item.id === selected ? 'true' : undefined}
              onClick={() => onSelect(item.id)}
            >
              {item.icon && <span className="desktop-sidebar-icon" aria-hidden="true">{item.icon}</span>}
              <span className="desktop-sidebar-label">{item.label}</span>
            </button>
          </li>)}
        </ul>
      </div>
    })}
  </nav>
}
