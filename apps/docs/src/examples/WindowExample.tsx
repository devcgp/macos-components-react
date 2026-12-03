import { useState } from 'react'
import { Button, InspectorPanel, Sidebar, SplitView, Table, Toolbar, Window } from '@cgpdesktopui/ui'

const files = [
  { id: 'coast', name: { 'zh-CN': '海岸.jpg', en: 'Coast.jpg' }, dimensions: '2400 × 1600', favorite: true },
  { id: 'forest', name: { 'zh-CN': '林间.jpg', en: 'Forest.jpg' }, dimensions: '1920 × 1280', favorite: false },
]

export function WindowExample({ locale }: { locale: 'zh-CN' | 'en' }) {
  const t = (zh: string, en: string) => locale === 'en' ? en : zh
  const [collection, setCollection] = useState('all')
  const [collapsed, setCollapsed] = useState<string[]>([])
  const [showSidebar, setShowSidebar] = useState(true)
  const [selected, setSelected] = useState<string>()
  const visible = collection === 'favorites' ? files.filter(file => file.favorite) : files
  const active = visible.find(file => file.id === selected)
  const title = collection === 'favorites' ? t('收藏', 'Favorites') : t('所有照片', 'All Photos')

  return <Window
    data-theme="desktop"
    title={t('照片图库', 'Photo Library')}
    titleActions={<Button size="sm" aria-pressed={showSidebar} onClick={() => setShowSidebar(value => !value)}>
      {showSidebar ? t('隐藏侧栏', 'Hide sidebar') : t('显示侧栏', 'Show sidebar')}
    </Button>}
    toolbar={<Toolbar title={title}/>}
    footer={<output>{t(`${visible.length} 张照片`, `${visible.length} ${visible.length === 1 ? 'photo' : 'photos'}`)}</output>}
  >
    <SplitView leading={showSidebar && <Sidebar
      label={t('图库目录', 'Library collections')}
      groups={[{ id: 'library', label: t('图库', 'Library'), items: [
        { id: 'all', label: t('所有照片', 'All Photos') },
        { id: 'favorites', label: t('收藏', 'Favorites') },
      ] }]}
      selected={collection}
      collapsed={collapsed}
      onSelect={setCollection}
      onToggle={id => setCollapsed(value => value.includes(id) ? value.filter(item => item !== id) : [...value, id])}
    />}>
      <Table
        caption={t('照片', 'Photos')}
        columns={[{ id: 'name', label: t('文件', 'File') }, { id: 'size', label: t('尺寸', 'Dimensions') }]}
        rows={visible.map(file => ({ id: file.id, cells: {
          name: <Button size="sm" aria-pressed={active?.id === file.id} onClick={() => setSelected(file.id)}>{file.name[locale]}</Button>,
          size: file.dimensions,
        } }))}
      />
      {active && <InspectorPanel title={t('文件详情', 'File details')}>
        {active.name[locale]} · {active.dimensions}
      </InspectorPanel>}
    </SplitView>
  </Window>
}
