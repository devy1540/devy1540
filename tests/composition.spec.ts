import { test, expect } from "@playwright/test"
import { coreStories } from "../assets/design-system/catalog"

test("공통 SVG와 모든 기본 규칙을 좁은 화면에서 표시한다", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  for (const id of Object.values(coreStories)) {
    await page.goto("/iframe.html?viewMode=story&id=" + id)
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
    if (id === coreStories["circular-geometric"]) {
      const marks = page.locator(".symbol:not(.large)")
      await expect(marks.first()).toHaveCSS("width", "12px")
      await expect(marks.last()).toHaveCSS("width", "8px")
      await expect(marks.first()).not.toHaveCSS("mask-image", "none")
    }
  }
})

test("통합 목차에서 블로그 버튼의 실제 variant를 바꾸고 공통 예시로 돌아온다", async ({ page }) => {
  await page.goto("/?path=/story/cg-identity--markers")
  const local = page.frameLocator("#storybook-preview-iframe")
  await expect(local.getByRole("heading", { level: 1 })).toBeVisible()
  await expect(page.getByText("Devy Blog", { exact: true })).toBeVisible()
  await page.locator('[data-item-id="components-button"]').click()
  await page.locator('[data-item-id="components-button--playground"]').click()
  const remote = page.frameLocator("#storybook-ref-blog")
  const button = remote.getByRole("button", { name: "글 목록 보기" })
  await expect(button).toHaveAttribute("data-variant", "default")
  await page.locator("select").first().selectOption({ label: "outline" })
  await expect(button).toHaveAttribute("data-variant", "outline")
  await page.locator('[data-item-id="cg-identity--markers"]').click()
  await expect(local.getByRole("heading", { level: 1 })).toBeVisible()
})
