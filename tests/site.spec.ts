import { readdirSync } from "node:fs"
import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

const slugs = readdirSync("content/posts")
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => file.replace(/\.mdx$/, ""))

const pages = ["/", "/blog/", "/404.html", ...slugs.map((s) => `/blog/${s}/`)]

for (const path of pages) {
  test(`${path} has no accessibility problems`, async ({ page }) => {
    await page.goto(path)
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze()
    expect(results.violations).toEqual([])
  })

  for (const width of [360, 390, 1440]) {
    test(`${path} fits a ${width}px screen`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(path)
      const pageWidth = await page.evaluate(
        () => document.documentElement.scrollWidth,
      )
      expect(pageWidth).toBeLessThanOrEqual(width)
    })
  }
}

test("the home page shows its sections in order", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Hey, I'm Gustavo!",
  )
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "Companies I've worked with:",
    "What I do",
    "How I got here",
    "Away from the keyboard",
    "From the blog",
    "Say hello",
  ])
})

test("the menu and the photo area touch, without a gap", async ({ page }) => {
  await page.goto("/")
  const menu = await page.locator("header").boundingBox()
  const photoArea = await page.locator("main > div").first().boundingBox()
  expect(menu && menu.y + menu.height).toBe(photoArea?.y)
})

test("the site font and the photo load", async ({ page }) => {
  await page.goto("/")
  const fontLoaded = await page.evaluate(async () => {
    await document.fonts.ready
    return [...document.fonts].some((font) => font.status === "loaded")
  })
  expect(fontLoaded).toBe(true)
  const photo = page.getByRole("img", { name: /Gustavo smiling/ })
  await expect(photo).toHaveJSProperty("complete", true)
  await expect(photo).toHaveJSProperty("naturalWidth", 640)
})

test("every link inside the site leads somewhere", async ({ page }) => {
  for (const path of pages) {
    await page.goto(path)
    const links = await page
      .locator("a[href^='/'], a[href^='#']")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => (anchor as HTMLAnchorElement).href),
      )
    for (const link of new Set(links)) {
      const response = await page.request.get(link)
      expect(response.status(), link).toBe(200)
      const { hash } = new URL(link)
      if (hash) {
        expect(await response.text(), link).toContain(`id="${hash.slice(1)}"`)
      }
    }
  }
})

test("the blog leads to an article", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("link", { name: "Read the blog" }).click()
  await expect(page).toHaveURL("/blog/")
  const firstArticle = page.getByRole("main").getByRole("link").first()
  const title = await firstArticle.innerText()
  await firstArticle.click()
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title)
})

for (const path of pages.filter((path) => path !== "/404.html")) {
  test(`${path} can be found and shared`, async ({ page }) => {
    await page.goto(path)
    await expect(page).toHaveTitle(/Gustavo Rodrigues/)
    await expect(page.locator("meta[name=description]")).toHaveCount(1)
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      `https://gustavorodrigues19.github.io${path}`,
    )
    const image = await page
      .locator("meta[property='og:image']")
      .getAttribute("content")
    const response = await page.request.get(new URL(image ?? "").pathname)
    expect(response.headers()["content-type"]).toBe("image/png")
  })
}

test("the feed and the sitemap list every article", async ({ request }) => {
  for (const file of ["/feed.xml", "/sitemap.xml"]) {
    const text = await (await request.get(file)).text()
    for (const slug of slugs) {
      expect(text, file).toContain(`/blog/${slug}/`)
    }
  }
})
