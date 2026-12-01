import { componentDocs } from './catalog'
import { isComponentAvailable } from './component-release'
import type { Locale } from './locale'

export const documentStart = '/desktop/getting-started/introduction'

export function homeHref(locale: Locale) {
  return locale === 'en' ? '/en' : '/'
}

export function isHomePath(path: string) {
  return path === '/' || path === '/en' || path === '/en/'
}

const legacyPaths: Record<string, string> = {
  '/overview': documentStart,
  '/design-system/desktop': documentStart,
  '/design-system/tahoe': documentStart,
  '/desktop/showcase': documentStart,
  '/desktop/design': '/desktop/foundations/control-geometry',
  '/desktop/colors': '/desktop/foundations/color',
  '/desktop/foundations/accessibility': '/desktop/foundations/color',
}

export function documentPath(path: string) {
  const normalized = path.replace(/^\/en(?=\/|$)/, '').replace(/^\/tahoe(?=\/|$)/, '/desktop').replace(/\/$/, '')
  return legacyPaths[normalized] ?? (normalized || documentStart)
}

export function documentHref(href: string, locale: Locale) {
  const [route, suffix = ''] = /^([^?#]+)(.*)$/.exec(href.replace(/^#(?=\/)/, ''))?.slice(1) ?? []
  if (!route || !/^\/(?:en\/)?(?:desktop|tahoe)(?:\/|$)/.test(route)) return href
  const path = documentPath(route)
  return (locale === 'en' ? '/en' + path : path) + suffix
}

export function markdownDocumentHref(href: string, locale: Locale) {
  const localized = documentHref(href, locale)
  const path = documentPath(localized.split(/[?#]/)[0])
  const id = path.startsWith('/desktop/') ? path.slice('/desktop/'.length) : ''
  return componentDocs.some(doc => doc.id === id) && !isComponentAvailable(id) ? undefined : localized
}
