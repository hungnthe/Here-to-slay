import { expect, test } from '@playwright/test'
import { SIGNAL_GOAL } from '../packages/engine/src/index'

test('hai người chơi cùng nạp trạm và thấy lại kết quả khi tải lại', async ({ page, browser, baseURL }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Tạo phòng mới' }).click()
  const code = await page.getByTestId('room-code').innerText()
  const second = await browser.newPage({ baseURL })
  try {
    await second.goto('/')
    await second.getByLabel('Vào phòng bằng mã').fill(code)
    await second.getByRole('button', { name: 'Vào phòng', exact: true }).click()
    const firstPulse = page.getByRole('button', { name: 'Gửi xung' })
    const secondPulse = second.getByRole('button', { name: 'Gửi xung' })
    await Promise.all([firstPulse.click(), secondPulse.click()])
    for (const client of [page, second]) {
      await expect(client.getByTestId('charge')).toHaveText('2 / ' + SIGNAL_GOAL)
    }

    await second.reload()
    await expect(second.getByTestId('charge')).toHaveText('2 / ' + SIGNAL_GOAL)
    for (let i = 2; i < SIGNAL_GOAL; i++) await firstPulse.click()
    await expect(second.getByRole('heading', { name: 'Đã lên sóng.' })).toBeVisible()
    await expect(second.getByRole('button', { name: 'Đã kích hoạt trạm' })).toBeDisabled()
  } finally {
    await second.close()
  }
})

test('báo lỗi khi nhập mã phòng sai định dạng', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Vào phòng bằng mã').fill('GG')
  await page.getByRole('button', { name: 'Vào phòng', exact: true }).click()
  await expect(page.getByRole('alert')).toContainText('Nhập đủ 8 ký tự')
})
