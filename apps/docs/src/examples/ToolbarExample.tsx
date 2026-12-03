import { useId, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faArrowRight, faArrowsRotate, faEllipsis, faFolder, faTableCellsLarge, faList, faTableColumns, faImage } from '@fortawesome/free-solid-svg-icons'
import { DropdownMenu, IconButton, SearchField, SegmentedControl, Select, Toolbar, Window } from '@cgpdesktopui/ui'
import { useLocale } from '../app/locale'

export function ToolbarExample() {
  const { tr } = useLocale()
  const name = useId()
  const [size, setSize] = useState<'medium' | 'xl'>('medium')
  const [view, setView] = useState('')
  const [format, setFormat] = useState('all')
  const [query, setQuery] = useState('')
  const [position, setPosition] = useState(1)
  const [message, setMessage] = useState('')
  const views = [
    { id: 'grid', label: tr('网格', 'Grid'), icon: faTableCellsLarge },
    { id: 'list', label: tr('列表', 'List'), icon: faList },
    { id: 'columns', label: tr('分栏', 'Columns'), icon: faTableColumns },
    { id: 'gallery', label: tr('画廊', 'Gallery'), icon: faImage },
  ]
  const activeView = views.find(option => option.id === view) ?? views[0]
  const files = [
    { name: tr('海岸.jpg', 'Coast.jpg'), format: 'JPEG' },
    { name: tr('林间.png', 'Forest.png'), format: 'PNG' },
  ].filter(file => (position === 1 || file.format === 'JPEG') && (format === 'all' || file.format === format) &&
    file.name.toLowerCase().includes(query.trim().toLowerCase()))

  return <div data-theme="desktop" className="toolbar-example">
    <Select label={tr('工具栏尺寸', 'Toolbar size')} value={size} onChange={event => setSize(event.target.value === 'xl' ? 'xl' : 'medium')}>
      <option value="medium">Medium · 24 px</option>
      <option value="xl">XL · 36 px</option>
    </Select>
    <Window title={tr('照片图库', 'Photo Library')}
      toolbar={<Toolbar
        size={size}
        title={position === 1 ? tr('所有照片', 'All Photos') : tr('最近照片', 'Recent Photos')}
        actionsLabel={tr('导航操作', 'Navigation actions')}
        actions={<>
          <IconButton label={tr('后退', 'Back')} icon={<FontAwesomeIcon icon={faArrowLeft}/>} disabled={position === 0} onClick={() => { setPosition(0); setMessage('') }}/>
          <IconButton label={tr('前进', 'Forward')} icon={<FontAwesomeIcon icon={faArrowRight}/>} disabled={position === 1} onClick={() => { setPosition(1); setMessage('') }}/>
          <IconButton label={tr('打开图库', 'Open library')} icon={<FontAwesomeIcon icon={faFolder}/>} onClick={() => setMessage(tr('已打开图库', 'Library opened'))}/>
        </>}
        items={<>
          <IconButton label={tr('刷新', 'Refresh')} icon={<FontAwesomeIcon icon={faArrowsRotate}/>} onClick={() => setMessage(tr('已刷新', 'Refreshed'))}/>
          <SegmentedControl label={tr('显示方式', 'View mode')} name={name} value={activeView.label} options={views.map(option => option.label)}
            renderIcon={label => <FontAwesomeIcon icon={(views.find(option => option.label === label) ?? views[0]).icon}/>}
            onChange={label => setView((views.find(option => option.label === label) ?? views[0]).id)}/>
          <Select hideLabel label={tr('图片格式', 'Image format')} value={format} onChange={event => setFormat(event.target.value)}>
            <option value="all">{tr('全部', 'All')}</option>
            <option value="JPEG">JPEG</option>
            <option value="PNG">PNG</option>
          </Select>
          <DropdownMenu label={tr('更多操作', 'More actions')} icon={<FontAwesomeIcon icon={faEllipsis}/>} actions={[
            { id: 'clear-search', label: tr('清除搜索', 'Clear search'), disabled: !query, onSelect: () => setQuery('') },
          ]}/>
        </>}
        search={<SearchField className="desktop-toolbar-search" aria-label={tr('搜索照片', 'Search photos')} placeholder={tr('搜索', 'Search')} value={query} onChange={event => setQuery(event.target.value)}/>}
      />}
      footer={<output>{message || tr(`${files.length} 张照片`, `Photos: ${files.length}`)}</output>}
    >
      <div className="toolbar-example-content" data-layout={activeView.id}>
        {files.map(file => <span key={file.name}>{file.name}</span>)}
        {files.length === 0 && <span>{tr('没有匹配的照片', 'No matching photos')}</span>}
      </div>
    </Window>
  </div>
}
