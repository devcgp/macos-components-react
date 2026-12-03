import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock, faUsers, faDesktop, faFile, faDownload, faCloud, faHouse, faNetworkWired, faTrash } from '@fortawesome/free-solid-svg-icons'
import { Sidebar, type SidebarDensity } from '@cgpdesktopui/ui'
import '@cgpdesktopui/ui/styles.css'

export const densityLabels = {
  compact: 'Compact', regular: 'Regular', spacious: 'Spacious',
  recents: 'Recents', shared: 'Shared', favorites: 'Favorites', desktop: 'Desktop',
  documents: 'Documents', downloads: 'Downloads', locations: 'Locations',
  cloud: 'iCloud Drive', home: 'Home', network: 'Network', trash: 'Trash', tags: 'Tags',
}

const densities: SidebarDensity[] = ['compact', 'regular', 'spacious']

export function SidebarDensities({ labels = densityLabels }: { labels?: typeof densityLabels } = {}) {
  const [selected, setSelected] = useState('recents')
  const [collapsed, setCollapsed] = useState(['tags'])
  const groups = [
    { id: 'library', items: [
      { id: 'recents', label: labels.recents, icon: <FontAwesomeIcon icon={faClock}/> },
      { id: 'shared', label: labels.shared, icon: <FontAwesomeIcon icon={faUsers}/> },
    ] },
    { id: 'favorites', label: labels.favorites, items: [
      { id: 'desktop', label: labels.desktop, icon: <FontAwesomeIcon icon={faDesktop}/> },
      { id: 'documents', label: labels.documents, icon: <FontAwesomeIcon icon={faFile}/> },
      { id: 'downloads', label: labels.downloads, icon: <FontAwesomeIcon icon={faDownload}/> },
    ] },
    { id: 'locations', label: labels.locations, items: [
      { id: 'cloud', label: labels.cloud, icon: <FontAwesomeIcon icon={faCloud}/> },
      { id: 'home', label: labels.home, icon: <FontAwesomeIcon icon={faHouse}/> },
      { id: 'network', label: labels.network, icon: <FontAwesomeIcon icon={faNetworkWired}/> },
      { id: 'trash', label: labels.trash, icon: <FontAwesomeIcon icon={faTrash}/> },
    ] },
    { id: 'tags', label: labels.tags, items: [] },
  ]

  return <div data-theme="desktop" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, maxWidth: '100%' }}>
    {densities.map(density => <div key={density} style={{ width: 'var(--desktop-sidebar-width)', maxWidth: '100%' }}>
      <p>{labels[density]}</p>
      <Sidebar density={density} label={labels[density]} groups={groups} selected={selected}
        collapsed={collapsed} onSelect={setSelected}
        onToggle={id => setCollapsed(previous => previous.includes(id)
          ? previous.filter(group => group !== id)
          : [...previous, id])}/>
    </div>)}
  </div>
}
