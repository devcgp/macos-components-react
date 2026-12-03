import { expect, test } from '@playwright/test'

test('uses the Figma geometry in both toolbar sizes and keeps the controls interactive', async ({ page }) => {
  await page.goto('/en/desktop/toolbar')
  const size = page.getByRole('combobox', { name: 'Toolbar size' })
  const window = page.getByRole('region', { name: 'Photo Library', exact: true })
  const group = window.getByRole('group', { name: 'Navigation actions' })
  const search = window.getByRole('searchbox', { name: 'Search photos' })
  for (const variant of [
    { size: 'medium', height: 24, groupWidth: 72, childWidth: 24, childHeight: 20, menuWidth: 39, segmentsWidth: 121 },
    { size: 'xl', height: 36, groupWidth: 100, childWidth: 32, childHeight: 28, menuWidth: 50, segmentsWidth: 145 },
  ]) {
    await size.selectOption(variant.size)
    for (const control of [
      window.getByRole('button', { name: 'Refresh' }),
      window.getByRole('radiogroup', { name: 'View mode' }),
      window.getByRole('combobox', { name: 'Image format' }),
      window.getByRole('button', { name: 'More actions' }),
      search.locator('..'),
      group,
    ]) await expect(control).toHaveCSS('height', `${variant.height}px`)
    await expect(window.getByRole('radiogroup', { name: 'View mode' })).toHaveCSS('width', `${variant.segmentsWidth}px`)
    await expect(window.getByRole('button', { name: 'Refresh' })).toHaveCSS('width', `${variant.height}px`)
    await expect(window.getByRole('button', { name: 'More actions' })).toHaveCSS('min-width', `${variant.menuWidth}px`)
    await expect(group).toHaveCSS('width', `${variant.groupWidth}px`)
    await expect(group.getByRole('button', { name: 'Back' })).toHaveCSS('width', `${variant.childWidth}px`)
    await expect(group.getByRole('button', { name: 'Back' })).toHaveCSS('height', `${variant.childHeight}px`)
    await expect(search.locator('..')).toHaveCSS('width', '130px')
  }
  await window.getByRole('radio', { name: 'List' }).check()
  await expect(window.locator('[data-layout]')).toHaveAttribute('data-layout', 'list')
  await window.getByRole('combobox', { name: 'Image format' }).selectOption('PNG')
  await expect(window.getByText('Forest.png', { exact: true })).toBeVisible()
  await search.fill('no match')
  await expect(window.getByText('No matching photos')).toBeVisible()
  await window.getByRole('button', { name: 'More actions' }).press('Enter')
  await page.getByRole('menuitem', { name: 'Clear search' }).click()
  await expect(search).toHaveValue('')
  await page.setViewportSize({ width: 375, height: 800 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375)
})
