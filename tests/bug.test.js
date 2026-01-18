import { test } from "@playwright/test"


test("bug", async ({ page, browserName, headless }) => {
    const hover = await page.evaluate(() => window.matchMedia("(hover: hover)").matches)
    const pointerFine = await page.evaluate(() => window.matchMedia("(pointer: fine)").matches)
    console.log(`${browserName} ${headless ? '' : 'non-'}headless Hover:`, hover, ", pointer fine: ", pointerFine)
})