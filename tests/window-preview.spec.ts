import { expect, test } from '@playwright/test'

test('composes window chrome and keeps gallery state through a sidebar toggle', async ({ page }) => {
  await page.goto('/en/desktop/window')
  const window = page.getByRole('region', { name: 'Photo Library', exact: true })
  const sidebar = window.getByRole('navigation', { name: 'Library collections' })
  await expect(window.getByRole('status')).toHaveText('2 photos')
  await sidebar.getByRole('button', { name: 'Favorites', exact: true }).click()
  await expect(window.getByRole('status')).toHaveText('1 photo')
  await window.getByRole('button', { name: 'Coast.jpg' }).click()
  await expect(window.getByRole('complementary', { name: 'File details' })).toContainText('2400 × 1600')
  await window.getByRole('button', { name: 'Hide sidebar' }).click()
  await expect(sidebar).toHaveCount(0)
  await window.getByRole('button', { name: 'Show sidebar' }).click()
  await expect(sidebar.getByRole('button', { name: 'Favorites', exact: true })).toHaveAttribute('aria-current', 'true')
  await page.setViewportSize({ width: 375, height: 800 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375)
})

test('scrolls a height-constrained body while keeping title and footer in place', async ({ page }) => {
  await page.goto('/en/desktop/window')
  const window = page.getByRole('region', { name: 'Photo Library', exact: true })
  const result = await window.evaluate(element => {
    element.style.height = '130px'
    const body = element.querySelector<HTMLElement>('.desktop-window-body')!
    const footer = element.querySelector<HTMLElement>('.desktop-window-footer')!
    const before = footer.getBoundingClientRect().top
    body.scrollTop = body.scrollHeight
    return { scrolled: body.scrollTop > 0, stableFooter: footer.getBoundingClientRect().top === before }
  })
  expect(result).toEqual({ scrolled: true, stableFooter: true })
})
