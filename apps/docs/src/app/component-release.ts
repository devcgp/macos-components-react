// Add an ID when its implementation, bilingual docs, and preview are ready.
const releasedComponents = new Set(['button', 'sidebar'])

export function isComponentAvailable(id: string) {
  return typeof __DOCS_PRODUCTION__ === 'undefined' || !__DOCS_PRODUCTION__ || releasedComponents.has(id)
}
